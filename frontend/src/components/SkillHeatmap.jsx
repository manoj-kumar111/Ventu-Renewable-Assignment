import { Title, Text } from '@mantine/core';
import {ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Legend, Cell } from 'recharts';

export default function SkillHeatmap({ data }) {
  const heatmapData = data.map((candidate, index) => ({
    name: candidate.name,
    crisis: candidate.crisis_management_score,
    sustainability: candidate.sustainability_score,
    team: candidate.team_motivation_score,
    total: candidate.total_score,
    index: index,
  }));

  const getColorForScore = (score) => {
    if (score >= 80) return '#2f9e44'; // Dark green
    if (score >= 70) return '#51cf66'; // Green
    if (score >= 60) return '#ffd43b'; // Yellow
    if (score >= 50) return '#ff922b'; // Orange
    return '#fa5252'; // Red
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          backgroundColor: 'white',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{data.name}</p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Crisis: {data.crisis.toFixed(1)}</p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Sustainability: {data.sustainability.toFixed(1)}</p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Team: {data.team.toFixed(1)}</p>
          <p style={{ margin: '5px 0', fontSize: '12px', fontWeight: 'bold' }}>
            Total: {data.total.toFixed(1)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <Title order={2} mb="md" style={{ color: '#2d6a4f' }}>
        📊 Skill Heatmap Visualization
      </Title>
      <Text size="sm" c="dimmed" mb="lg">
        Visual representation of candidate performance across all evaluation criteria.
        Bubble size represents total score, color intensity indicates crisis management capability.
      </Text>

      <div style={{ width: '100%', height: '600px' }}>
        <ResponsiveContainer>
          <ScatterChart
            margin={{ top: 20, right: 20, bottom: 60, left: 80 }}
          >
            <XAxis
              type="number"
              dataKey="sustainability"
              name="Sustainability Score"
              domain={[0, 100]}
              label={{ value: 'Sustainability Knowledge Score', position: 'bottom', offset: 40 }}
            />
            <YAxis
              type="number"
              dataKey="team"
              name="Team Motivation"
              domain={[0, 100]}
              label={{ value: 'Team Motivation Score', angle: -90, position: 'insideLeft', offset: 60 }}
            />
            <ZAxis
              type="number"
              dataKey="total"
              range={[100, 1000]}
              name="Total Score"
            />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Candidates" data={heatmapData}>
              {heatmapData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColorForScore(entry.crisis)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#2f9e44', borderRadius: '4px' }}></div>
          <Text size="sm">Excellent (80-100)</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#51cf66', borderRadius: '4px' }}></div>
          <Text size="sm">Good (70-79)</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#ffd43b', borderRadius: '4px' }}></div>
          <Text size="sm">Fair (60-69)</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#ff922b', borderRadius: '4px' }}></div>
          <Text size="sm">Below Average (50-59)</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#fa5252', borderRadius: '4px' }}></div>
          <Text size="sm">Poor (&lt;50)</Text>
        </div>
      </div>
    </div>
  );
}
