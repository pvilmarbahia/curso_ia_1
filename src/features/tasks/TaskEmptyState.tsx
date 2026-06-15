import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Button, Stack, Typography } from '@mui/material';

export function TaskEmptyState() {
  return (
    <Stack spacing={2} alignItems="center" sx={{ py: { xs: 6, md: 8 }, textAlign: 'center' }}>
      <AddCircleOutlineIcon color="primary" sx={{ fontSize: 56 }} />
      <Stack spacing={1}>
        <Typography component="h3" variant="h5">
          Aun no hay tareas
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
          Crea tu primera tarea para empezar a priorizarla con el modelo ICE.
        </Typography>
      </Stack>
      <Button variant="contained" startIcon={<AddCircleOutlineIcon />}>
        Crear tarea
      </Button>
    </Stack>
  );
}
