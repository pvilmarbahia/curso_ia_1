import { Box, Paper, Stack, Typography } from '@mui/material';

import { TaskEmptyState } from './TaskEmptyState';

export function TaskDashboardPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h2" variant="h4" gutterBottom>
          Tareas prioritarias
        </Typography>
        <Typography color="text.secondary">
          Ordena tus proximas tareas con una puntuacion ICE clara y editable.
        </Typography>
      </Box>

      <Paper
        component="section"
        variant="outlined"
        sx={{
          p: { xs: 2, md: 3 },
          bgcolor: 'background.paper',
        }}
      >
        <TaskEmptyState />
      </Paper>
    </Stack>
  );
}
