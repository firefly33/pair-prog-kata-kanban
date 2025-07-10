import {
  Paper,
  Typography,
  Box,
  Badge
} from '@mui/material';
import { KanbanCard } from './KanbanCard';
import { AddCardButton } from './AddCardButton';
import type { KanbanCard as KanbanCardType, KanbanStatus, KanbanColumn as KanbanColumnType } from '../types/kanban';

interface KanbanColumnProps {
  column: KanbanColumnType;
  cards: KanbanCardType[];
  onCardClick: (card: KanbanCardType) => void;
  onMoveCard: (id: string, newStatus: KanbanStatus) => void;
  onAddCard: (title: string, description: string, status: KanbanStatus) => void;
}

export function KanbanColumn({ column, cards, onCardClick, onMoveCard, onAddCard }: KanbanColumnProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        height: 'fit-content',
        minHeight: '500px',
        backgroundColor: '#fafafa',
        borderTop: `4px solid ${column.color}`
      }}
    >
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Badge badgeContent={cards.length} color="primary">
          <Typography
            variant="h6"
            component="h2"
            sx={{
              fontWeight: 'bold',
              color: column.color,
              textAlign: 'center'
            }}
          >
            {column.title}
          </Typography>
        </Badge>
      </Box>

      <Box sx={{ minHeight: '400px' }}>
        {cards.map((card) => (
          <KanbanCard
            key={card.id}
            card={card}
            onCardClick={onCardClick}
            onMoveCard={onMoveCard}
          />
        ))}
        
        {cards.length === 0 && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '200px',
              border: '2px dashed #ccc',
              borderRadius: 2,
              mb: 2
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Aucune carte dans cette colonne
            </Typography>
          </Box>
        )}
      </Box>

      <AddCardButton status={column.id} onAddCard={onAddCard} />
    </Paper>
  );
}
