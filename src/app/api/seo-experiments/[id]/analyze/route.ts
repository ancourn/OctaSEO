import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import ZAI from 'z-ai-web-dev-sdk';

// POST /api/seo-experiments/[id]/analyze - Analyze experiment results
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get experiment with results
    const experiment = await db.seoExperiment.findUnique({
      where: { id: params.id },
      include: {
        variations: {
          include: {
            results: {
              orderBy: { createdAt: 'desc' },
              take: 100
            }
          }
        },
        results: {
          orderBy: { createdAt: 'desc' },
          take: 200
        }
      }
    });

    if (!experiment) {
      return NextResponse.json(
        { error: 'Experiment not found' },
        { status: 404 }
      );
    }

    // Perform statistical analysis
    const analysis = await performStatisticalAnalysis(experiment);
    
    // Get AI-powered insights
    const aiInsights = await getAIInsights(experiment, analysis);

    // Update experiment with analysis results
    await db.seoExperiment.update({
      where: { id: params.id },
      data: {
        // Store analysis results in metadata or create a separate analysis table
        metadata: JSON.stringify({
          statisticalAnalysis: analysis,
          aiInsights: aiInsights,
          analyzedAt: new Date().toISOString()
        })
      }
    });

    return NextResponse.json({
      analysis,
      aiInsights,
      recommendations: generateRecommendations(experiment, analysis, aiInsights)
    });

  } catch (error) {
    console.error('Error analyzing experiment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function performStatisticalAnalysis(experiment: any) {
  const variations = experiment.variations;
  const results = experiment.results;

  // Group results by variation
  const variationResults: { [key: string]: any[] } = {};
  variations.forEach(variation => {
    variationResults[variation.id] = results.filter(r => r.variationId === variation.id);
  });

  const analysis = {
    variations: [],
    overall: {
      totalSamples: results.length,
      testDuration: calculateTestDuration(experiment),
      confidenceLevel: 0.95
    }
  };

  // Analyze each variation
  for (const variation of variations) {
    const variationResultData = variationResults[variation.id];
    const metrics = analyzeVariationMetrics(variationResultData, experiment.targetMetric);
    
    const variationAnalysis = {
      id: variation.id,
      name: variation.name,
      isControl: variation.isControl,
      metrics: metrics,
      sampleSize: variationResultData.length,
      conversionRate: calculateConversionRate(variationResultData, experiment.targetMetric),
      confidence: calculateConfidence(variationResultData, experiment.targetMetric),
      improvement: calculateImprovement(variationResultData, experiment.baselineValue, experiment.targetMetric)
    };

    analysis.variations.push(variationAnalysis);
  }

  // Calculate statistical significance between variations
  analysis.significance = calculateStatisticalSignificance(analysis.variations);

  return analysis;
}

function analyzeVariationMetrics(results: any[], targetMetric: string) {
  const metricValues = results.map(r => r.value).filter(v => v !== null);
  
  if (metricValues.length === 0) {
    return {
      mean: 0,
      median: 0,
      standardDeviation: 0,
      min: 0,
      max: 0
    };
  }

  const mean = metricValues.reduce((sum: number, val: number) => sum + val, 0) / metricValues.length;
  const sortedValues = [...metricValues].sort((a, b) => a - b);
  const median = sortedValues.length % 2 === 0 
    ? (sortedValues[sortedValues.length / 2 - 1] + sortedValues[sortedValues.length / 2]) / 2
    : sortedValues[Math.floor(sortedValues.length / 2)];
  
  const variance = metricValues.reduce((sum: number, val: number) => sum + Math.pow(val - mean, 2), 0) / metricValues.length;
  const standardDeviation = Math.sqrt(variance);

  return {
    mean,
    median,
    standardDeviation,
    min: Math.min(...metricValues),
    max: Math.max(...metricValues)
  };
}

function calculateConversionRate(results: any[], targetMetric: string) {
  if (results.length === 0) return 0;
  
  const totalValue = results.reduce((sum: number, r: any) => sum + (r.value || 0), 0);
  return totalValue / results.length;
}

function calculateConfidence(results: any[], targetMetric: string) {
  if (results.length < 30) return 0; // Not enough data for confidence calculation
  
  const metrics = analyzeVariationMetrics(results, targetMetric);
  const standardError = metrics.standardDeviation / Math.sqrt(results.length);
  const confidenceInterval = 1.96 * standardError; // 95% confidence
  
  return Math.min(0.99, Math.max(0, 1 - (confidenceInterval / metrics.mean)));
}

function calculateImprovement(results: any[], baselineValue: number, targetMetric: string) {
  if (results.length === 0 || baselineValue === 0) return 0;
  
  const currentValue = calculateConversionRate(results, targetMetric);
  return ((currentValue - baselineValue) / baselineValue) * 100;
}

function calculateStatisticalSignificance(variations: any[]) {
  if (variations.length < 2) return null;
  
  const control = variations.find(v => v.isControl);
  if (!control) return null;
  
  const significanceResults: any[] = [];
  
  for (const variation of variations) {
    if (variation.isControl) continue;
    
    // Perform t-test between control and variation
    const tTest = performTTest(control, variation);
    
    significanceResults.push({
      variationId: variation.id,
      variationName: variation.name,
      tStatistic: tTest.tStatistic,
      pValue: tTest.pValue,
      isSignificant: tTest.pValue < 0.05,
      confidence: 1 - tTest.pValue
    });
  }
  
  return significanceResults;
}

function performTTest(control: any, variation: any) {
  // Simplified t-test calculation
  const n1 = control.sampleSize;
  const n2 = variation.sampleSize;
  const mean1 = control.metrics.mean;
  const mean2 = variation.metrics.mean;
  const var1 = Math.pow(control.metrics.standardDeviation, 2);
  const var2 = Math.pow(variation.metrics.standardDeviation, 2);
  
  const pooledStd = Math.sqrt(((n1 - 1) * var1 + (n2 - 1) * var2) / (n1 + n2 - 2));
  const tStatistic = (mean1 - mean2) / (pooledStd * Math.sqrt(1/n1 + 1/n2));
  
  // Simplified p-value calculation (would normally use t-distribution)
  const pValue = 2 * (1 - normalCDF(Math.abs(tStatistic)));
  
  return { tStatistic, pValue };
}

function normalCDF(x: number) {
  // Approximation of normal cumulative distribution function
  return 0.5 * (1 + erf(x / Math.sqrt(2)));
}

function erf(x: number) {
  // Approximation of error function
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  
  return sign * y;
}

function calculateTestDuration(experiment: any) {
  if (!experiment.startedAt) return 0;
  
  const endTime = experiment.completedAt ? new Date(experiment.completedAt) : new Date();
  const startTime = new Date(experiment.startedAt);
  
  return Math.floor((endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60 * 24)); // days
}

async function getAIInsights(experiment: any, analysis: any) {
  try {
    const zai = await ZAI.create();

    const prompt = `
    Analyze the following SEO A/B test experiment and provide insights:

    Experiment Details:
    - Name: ${experiment.name}
    - Type: ${experiment.type}
    - Hypothesis: ${experiment.hypothesis}
    - Target Metric: ${experiment.targetMetric}
    - Baseline Value: ${experiment.baselineValue}
    - Expected Improvement: ${experiment.expectedImprovement}%

    Statistical Analysis Results:
    - Total Samples: ${analysis.overall.totalSamples}
    - Test Duration: ${analysis.overall.testDuration} days
    - Confidence Level: ${analysis.overall.confidenceLevel * 100}%

    Variations:
    ${analysis.variations.map((v: any) => `
    - ${v.name} (${v.isControl ? 'Control' : 'Variation'}):
      * Sample Size: ${v.sampleSize}
      * Conversion Rate: ${(v.conversionRate * 100).toFixed(2)}%
      * Confidence: ${(v.confidence * 100).toFixed(1)}%
      * Improvement: ${v.improvement.toFixed(2)}%
    `).join('\n')}

    Statistical Significance:
    ${analysis.significance ? analysis.significance.map((s: any) => `
    - ${s.variationName} vs Control:
      * T-statistic: ${s.tStatistic.toFixed(3)}
      * P-value: ${s.pValue.toFixed(4)}
      * Significant: ${s.isSignificant ? 'Yes' : 'No'}
      * Confidence: ${(s.confidence * 100).toFixed(1)}%
    `).join('\n') : 'No significance data available'}

    Please provide:
    1. Overall assessment of the experiment results
    2. Key insights and observations
    3. Statistical interpretation
    4. Practical implications
    5. Recommendations for next steps
    6. Potential risks or limitations

    Format the response as a structured JSON object with the following keys:
    - overallAssessment
    - keyInsights (array of strings)
    - statisticalInterpretation
    - practicalImplications
    - recommendations (array of strings)
    - risksAndLimitations
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert SEO analyst and statistician specializing in A/B testing and experimental design. Provide detailed, actionable insights based on statistical analysis.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    });

    const response = completion.choices[0]?.message?.content;
    if (response) {
      try {
        return JSON.parse(response);
      } catch (error) {
        console.error('Failed to parse AI response as JSON:', error);
        return {
          overallAssessment: response,
          keyInsights: [],
          statisticalInterpretation: '',
          practicalImplications: '',
          recommendations: [],
          risksAndLimitations: ''
        };
      }
    }

    return null;
  } catch (error) {
    console.error('Error getting AI insights:', error);
    return null;
  }
}

function generateRecommendations(experiment: any, analysis: any, aiInsights: any) {
  const recommendations: string[] = [];

  // Check if experiment has enough data
  if (analysis.overall.totalSamples < 100) {
    recommendations.push('Continue running the test to collect more data for statistical significance.');
  }

  // Check for winning variation
  const winningVariation = analysis.variations
    .filter(v => !v.isControl)
    .sort((a, b) => b.improvement - a.improvement)[0];

  if (winningVariation && winningVariation.improvement > 5) {
    const significance = analysis.significance?.find(s => s.variationId === winningVariation.id);
    if (significance?.isSignificant) {
      recommendations.push(`Implement ${winningVariation.name} as it shows statistically significant improvement of ${winningVariation.improvement.toFixed(1)}%.`);
    } else {
      recommendations.push(`Consider extending the test duration for ${winningVariation.name} to achieve statistical significance.`);
    }
  }

  // Check for underperforming variations
  const losingVariations = analysis.variations
    .filter(v => !v.isControl && v.improvement < -5);

  if (losingVariations.length > 0) {
    recommendations.push('Stop underperforming variations to focus resources on promising tests.');
  }

  // Add AI recommendations if available
  if (aiInsights?.recommendations) {
    recommendations.push(...aiInsights.recommendations);
  }

  // Check test duration
  if (analysis.overall.testDuration < 7) {
    recommendations.push('Ensure the test runs for at least one week to account for day-of-week effects.');
  }

  // Check confidence levels
  const lowConfidenceVariations = analysis.variations.filter(v => v.confidence < 0.8);
  if (lowConfidenceVariations.length > 0) {
    recommendations.push('Increase sample size or test duration to improve confidence levels.');
  }

  return recommendations;
}