import { useState } from 'react';
import { Card, Grid, Badge, Group, Text, Button, RingProgress, Stack, Accordion, ActionIcon, Tooltip } from '@mantine/core';
import { IconShare, IconMail, IconPhone, IconBriefcase, IconCertificate, IconSchool } from '@tabler/icons-react';

export default function CandidateCards({ data }) {
  const [searchTerm, setSearchTerm] = useState('');

  const sortedData = [...data].sort((a, b) => b.total_score - a.total_score);

  const getScoreColor = (score) => {
    if (score >= 80) return 'green';
    if (score >= 70) return 'teal';
    if (score >= 60) return 'blue';
    if (score >= 50) return 'yellow';
    return 'orange';
  };

  const handleShare = (candidate) => {
    const text = `🌟 Candidate: ${candidate.name}
📊 Total Score: ${candidate.total_score}/100
🎯 Crisis Management: ${candidate.crisis_management_score}
♻️ Sustainability: ${candidate.sustainability_score}
👥 Team Motivation: ${candidate.team_motivation_score}
💼 Experience: ${candidate.experience_years} years
📧 Email: ${candidate.email}`;
    
    if (navigator.share) {
      navigator.share({
        title: `Candidate: ${candidate.name}`,
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Candidate information copied to clipboard!');
    }
  };

  return (
    <div>
      <Group justify="space-between" mb="lg">
        <div>
          <Text size="xl" fw={700} style={{ color: '#2d6a4f' }}>
            👥 All Candidates ({data.length})
          </Text>
          <Text size="sm" c="dimmed">
            Detailed profiles with AI evaluation insights
          </Text>
        </div>
      </Group>

      <Grid gutter="md">
        {sortedData.map((candidate, index) => {
          const skills = JSON.parse(candidate.skills);
          const certifications = JSON.parse(candidate.certifications);
          
          return (
            <Grid.Col key={candidate.id} span={{ base: 12, sm: 6, lg: 4 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder h="100%">
                <Stack gap="md">
                  <Group justify="space-between" align="flex-start">
                    <div style={{ flex: 1 }}>
                      <Group gap="xs" mb={4}>
                        <Text fw={700} size="lg">{candidate.name}</Text>
                        <Badge size="sm" color="gray" variant="light">#{index + 1}</Badge>
                      </Group>
                      <Group gap="xs" mb={2}>
                        <IconMail size={14} />
                        <Text size="xs" c="dimmed">{candidate.email}</Text>
                      </Group>
                      <Group gap="xs">
                        <IconBriefcase size={14} />
                        <Text size="xs" c="dimmed">{candidate.experience_years} years experience</Text>
                      </Group>
                    </div>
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

                  {/* Score Ring */}
                  <Group justify="center">
                    <RingProgress
                      size={140}
                      thickness={12}
                      sections={[
                        { value: candidate.total_score, color: getScoreColor(candidate.total_score) }
                      ]}
                      label={
                        <Text ta="center" fw={700} size="xl">
                          {candidate.total_score.toFixed(1)}
                        </Text>
                      }
                    />
                  </Group>

                  {/* Individual Scores */}
                  <Stack gap="xs">
                    <Group justify="space-between">
                      <Text size="sm">Crisis Management</Text>
                      <Badge color={getScoreColor(candidate.crisis_management_score)} variant="light">
                        {candidate.crisis_management_score.toFixed(1)}
                      </Badge>
                    </Group>
                    <Group justify="space-between">
                      <Text size="sm">Sustainability</Text>
                      <Badge color={getScoreColor(candidate.sustainability_score)} variant="light">
                        {candidate.sustainability_score.toFixed(1)}
                      </Badge>
                    </Group>
                    <Group justify="space-between">
                      <Text size="sm">Team Motivation</Text>
                      <Badge color={getScoreColor(candidate.team_motivation_score)} variant="light">
                        {candidate.team_motivation_score.toFixed(1)}
                      </Badge>
                    </Group>
                  </Stack>

                  {/* Education */}
                  <div>
                    <Group gap="xs" mb={4}>
                      <IconSchool size={16} />
                      <Text size="sm" fw={600}>Education</Text>
                    </Group>
                    <Text size="xs" c="dimmed">{candidate.education}</Text>
                  </div>

                  {/* Skills */}
                  <Accordion variant="contained">
                    <Accordion.Item value="skills">
                      <Accordion.Control>
                        <Text size="sm" fw={600}>Skills ({skills.length})</Text>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <Group gap="xs">
                          {skills.slice(0, 8).map((skill, idx) => (
                            <Badge key={idx} size="sm" variant="dot">
                              {skill}
                            </Badge>
                          ))}
                          {skills.length > 8 && (
                            <Badge size="sm" color="gray" variant="light">
                              +{skills.length - 8} more
                            </Badge>
                          )}
                        </Group>
                      </Accordion.Panel>
                    </Accordion.Item>

                    {certifications.length > 0 && (
                      <Accordion.Item value="certifications">
                        <Accordion.Control>
                          <Text size="sm" fw={600}>Certifications ({certifications.length})</Text>
                        </Accordion.Control>
                        <Accordion.Panel>
                          <Stack gap="xs">
                            {certifications.map((cert, idx) => (
                              <Group key={idx} gap="xs">
                                <IconCertificate size={14} color="#2d6a4f" />
                                <Text size="xs">{cert}</Text>
                              </Group>
                            ))}
                          </Stack>
                        </Accordion.Panel>
                      </Accordion.Item>
                    )}

                    <Accordion.Item value="feedback">
                      <Accordion.Control>
                        <Text size="sm" fw={600}>AI Feedback</Text>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <Stack gap="sm">
                          <div>
                            <Text size="xs" fw={600} c="green" mb={4}>Strengths:</Text>
                            <ul style={{ margin: 0, paddingLeft: '20px' }}>
                              {candidate.ai_feedback.crisis_management.strengths.map((strength, idx) => (
                                <li key={idx}><Text size="xs">{strength}</Text></li>
                              ))}
                            </ul>
                          </div>
                          {candidate.ai_feedback.crisis_management.concerns.length > 0 && (
                            <div>
                              <Text size="xs" fw={600} c="orange" mb={4}>Areas for Development:</Text>
                              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                                {candidate.ai_feedback.crisis_management.concerns.map((concern, idx) => (
                                  <li key={idx}><Text size="xs">{concern}</Text></li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <Text size="xs" c="dimmed" style={{ fontStyle: 'italic' }}>
                            {candidate.ai_feedback.overall_assessment}
                          </Text>
                        </Stack>
                      </Accordion.Panel>
                    </Accordion.Item>
                  </Accordion>
                </Stack>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>
    </div>
  );
}
