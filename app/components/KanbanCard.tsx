import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import type { KanbanCard as KanbanCardType, KanbanStatus } from '../types/kanban';

interface KanbanCardProps {
  card: KanbanCardType;
  onCardClick: (card: KanbanCardType) => void;
  onMoveCard: (id: string, newStatus: KanbanStatus) => void;
}

const statusOrder: KanbanStatus[] = ['todo', 'doing', 'done'];
const statusLabels = {
  todo: 'À faire',
  doing: 'En cours',
  done: 'Terminé'
};

const statusColors = {
  todo: '#f44336',
  doing: '#ff9800',
  done: '#4caf50'
};

export function KanbanCard({ card, onCardClick, onMoveCard }: KanbanCardProps) {
  const currentIndex = statusOrder.indexOf(card.status);
  const canMoveLeft = currentIndex > 0;
  const canMoveRight = currentIndex < statusOrder.length - 1;

  const handleMoveLeft = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (canMoveLeft && card.id) {
      onMoveCard(card.id, statusOrder[currentIndex - 1]);
    }
  };

  const handleMoveRight = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (canMoveRight && card.id) {
      onMoveCard(card.id, statusOrder[currentIndex + 1]);
    }
  };

  const handleCardClick = () => {
    onCardClick(card);
  };

  return (
    <Card
      sx={{
        mb: 2,
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3
        },
        borderLeft: `4px solid ${statusColors[card.status]}`
      }}
      onClick={handleCardClick}
    >
      <CardContent sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="h3" sx={{ flexGrow: 1, fontSize: '1rem' }}>
            {card.title}
          </Typography>
          <Chip
            label={statusLabels[card.status]}
            size="small"
            sx={{
              backgroundColor: statusColors[card.status],
              color: 'white',
              fontSize: '0.75rem'
            }}
          />
        </Box>

        {card.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}
          >
            {card.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <IconButton
            size="small"
            onClick={handleMoveLeft}
            disabled={!canMoveLeft}
            sx={{ opacity: canMoveLeft ? 1 : 0.3 }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            onClick={handleMoveRight}
            disabled={!canMoveRight}
            sx={{ opacity: canMoveRight ? 1 : 0.3 }}
          >
            <ArrowForwardIcon fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}
