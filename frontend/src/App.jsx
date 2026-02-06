import { useState } from 'react';
import { MantineProvider, AppShell, Container, Title, Tabs, Paper } from '@mantine/core';
import { IconTrophy, IconChartDots, IconUsers } from '@tabler/icons-react';
import Leaderboard from './components/Leaderboard';
import SkillHeatmap from './components/SkillHeatmap';
import CandidateCards from './components/CandidateCards';
import candidatesData from './data/candidates-data.json';

function App() {
  const [activeTab, setActiveTab] = useState('leaderboard');

  return (
    <MantineProvider
      theme={{
        primaryColor: 'green',
        colorScheme: 'light',
      }}
    >
      <AppShell
        padding="md"
        header={{ height: 80 }}
        styles={{
          main: {
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            minHeight: '100vh',
          },
        }}
      >
        <AppShell.Header>
          <Container size="xl" pt="md">
            <Title order={1} style={{ color: '#2d6a4f', textAlign: 'center' }}>
              🌱 Recycling Production Line Manager - Candidate Ranking System
            </Title>
          </Container>
        </AppShell.Header>

        <AppShell.Main>
          <Container size="xl" mt="xl">
            <Paper shadow="md" p="xl" radius="lg" withBorder>
              <Tabs value={activeTab} onChange={setActiveTab}>
                <Tabs.List grow>
                  <Tabs.Tab value="leaderboard" leftSection={<IconTrophy size={20} />}>
                    Leaderboard
                  </Tabs.Tab>
                  <Tabs.Tab value="heatmap" leftSection={<IconChartDots size={20} />}>
                    Skill Heatmap
                  </Tabs.Tab>
                  <Tabs.Tab value="candidates" leftSection={<IconUsers size={20} />}>
                    All Candidates
                  </Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="leaderboard" pt="xl">
                  <Leaderboard data={candidatesData} />
                </Tabs.Panel>

                <Tabs.Panel value="heatmap" pt="xl">
                  <SkillHeatmap data={candidatesData} />
                </Tabs.Panel>

                <Tabs.Panel value="candidates" pt="xl">
                  <CandidateCards data={candidatesData} />
                </Tabs.Panel>
              </Tabs>
            </Paper>
          </Container>
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}

export default App;
