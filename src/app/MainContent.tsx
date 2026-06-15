import { Box, Container } from '@mui/material';
import type { PropsWithChildren } from 'react';

export function MainContent({ children }: PropsWithChildren) {
  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
}
