import { Box } from '@mui/material';

import { TaskDashboardPage } from '../features/tasks/TaskDashboardPage';
import { AppHeader } from './AppHeader';
import { GlobalFeedbackRegion } from './GlobalFeedbackRegion';
import { MainContent } from './MainContent';

export function AppShell() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppHeader />
      <MainContent>
        <TaskDashboardPage />
      </MainContent>
      <GlobalFeedbackRegion />
    </Box>
  );
}
