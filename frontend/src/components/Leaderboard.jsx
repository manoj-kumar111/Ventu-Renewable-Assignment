import { useState, useMemo } from 'react';
import { Table, Badge, Button, Group, Text, Title, ActionIcon, Tooltip } from '@mantine/core';
import { IconShare, IconEye, IconMedal, IconTrophy, IconAward } from '@tabler/icons-react';

export default function Leaderboard({ data }) {
  const [sortBy, setSortBy] = useState('total_score');
  const [sortOrder, setSortOrder] = useState('desc');

  const sortedData = useMemo(() => {
    return [...data]
      .sort((a, b) => {
        const aValue = sortBy === 'total_score' ? a.total_score : a[sortBy];
        const bValue = sortBy === 'total_score' ? b.total_score : b[sortBy];
        return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
      })
      .slice(0, 10);
  }, [data, sortBy, sortOrder]);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'green';
    if (score >= 70) return 'teal';
    if (score >= 60) return 'blue';
    if (score >= 50) return 'yellow';
    return 'orange';
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <IconTrophy size={24} color="gold" />;
    if (rank === 2) return <IconMedal size={24} color="silver" />;
    if (rank === 3) return <IconAward size={24} color="#cd7f32" />;
    return null;
  };

  const handleShare = (candidate) => {
    const text = `🌟 Candidate: ${candidate.name}
📊 Total Score: ${candidate.total_score}/100
🎯 Crisis Management: ${candidate.crisis_management_score}
♻️ Sustainability: ${candidate.sustainability_score}
👥 Team Motivation: ${candidate.team_motivation_score}
💼 Experience: ${candidate.experience_years} years`;
    
    if (navigator.share) {
      navigator.share({
        title: `Top Candidate: ${candidate.name}`,
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Candidate information copied to clipboard!');
    }
  };

  return (
    <div>
      <Title order={2} mb="lg" style={{ color: '#2d6a4f' }}>
        🏆 Top 10 Candidates
      </Title>
      <Text size="sm" c="dimmed" mb="md">
        Click on column headers to sort. Showing the highest-ranked candidates based on AI evaluations.
      </Text>

      <Table.ScrollContainer minWidth={800}>
        <Table striped highlightOnHover withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Rank</Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('name')}>
                Name {sortBy === 'name' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('total_score')}>
                Total Score {sortBy === 'total_score' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('crisis_management_score')}>
                Crisis {sortBy === 'crisis_management_score' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('sustainability_score')}>
                Sustainability {sortBy === 'sustainability_score' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('team_motivation_score')}>
                Team {sortBy === 'team_motivation_score' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th style={{ cursor: 'pointer' }} onClick={() => handleSort('experience_years')}>
                Experience {sortBy === 'experience_years' && (sortOrder === 'desc' ? '↓' : '↑')}
              </Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {sortedData.map((candidate, index) => (
              <Table.Tr key={candidate.id}>
                <Table.Td>
                  <Group gap="xs">
                    {getRankIcon(index + 1)}
                    <Text fw={index < 3 ? 700 : 500}>{index + 1}</Text>
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Text fw={500}>{candidate.name}</Text>
                  <Text size="xs" c="dimmed">{candidate.email}</Text>
                </Table.Td>
                <Table.Td>
                  <Badge size="lg" color={getScoreColor(candidate.total_score)} variant="filled">
                    {candidate.total_score.toFixed(1)}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Badge color={getScoreColor(candidate.crisis_management_score)} variant="light">
                    {candidate.crisis_management_score.toFixed(1)}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Badge color={getScoreColor(candidate.sustainability_score)} variant="light">
                    {candidate.sustainability_score.toFixed(1)}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Badge color={getScoreColor(candidate.team_motivation_score)} variant="light">
                    {candidate.team_motivation_score.toFixed(1)}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Text size="sm">{candidate.experience_years} yrs</Text>
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <Tooltip label="Share Candidate">
                      <ActionIcon
                        color="blue"
                        variant="light"
                        onClick={() => handleShare(candidate)}
                      >
                        <IconShare size={18} />
                      </ActionIcon>
                    </Tooltip>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </div>
  );
}
