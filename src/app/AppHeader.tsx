import AddTaskIcon from '@mui/icons-material/AddTask';
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';

export function AppHeader() {
  return (
    <AppBar position="static" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        <AddTaskIcon aria-hidden="true" />
        <Box sx={{ flexGrow: 1 }}>
          <Typography component="h1" variant="h6">
            Gestor de Tareas ICE
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.82 }}>
            Prioriza tareas con Impact, Confidence y Ease
          </Typography>
        </Box>
        <Button color="inherit" variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.6)' }}>
          Crear tarea
        </Button>
      </Toolbar>
    </AppBar>
  );
}
