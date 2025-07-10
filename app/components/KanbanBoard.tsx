import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import { KanbanColumn } from './KanbanColumn';
import { CardModal } from './CardModal';
import { useKanban } from '../hooks/useKanban';
import type { KanbanCard, KanbanColumn as KanbanColumnType } from '../types/kanban';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
  },
});

const columns: KanbanColumnType[] = [
  {
    id: 'todo',
    title: 'À faire',
    color: '#f44336'
  },
  {
    id: 'doing',
    title: 'En cours',
    color: '#ff9800'
  },
  {
    id: 'done',
    title: 'Terminé',
    color: '#4caf50'
  }
];

export function KanbanBoard() {
  const { addCard, updateCard, moveCard, deleteCard, getCardsByStatus } = useKanban();
  const [selectedCard, setSelectedCard] = useState<KanbanCard | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCardClick = (card: KanbanCard) => {
    setSelectedCard(card);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCard(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            Tableau Kanban
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Organisez vos tâches efficacement
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(3, 1fr)'
            },
            gap: 3
          }}
        >
          {columns.map((column) => (
            <Box key={column.id}>
              <KanbanColumn
                column={column}
                cards={getCardsByStatus(column.id)}
                onCardClick={handleCardClick}
                onMoveCard={moveCard}
                onAddCard={addCard}
              />
            </Box>
          ))}
        </Box>

        <CardModal
          card={selectedCard}
          open={modalOpen}
          onClose={handleCloseModal}
          onUpdate={updateCard}
          onDelete={deleteCard}
        />
      </Container>
    </ThemeProvider>
  );
}
