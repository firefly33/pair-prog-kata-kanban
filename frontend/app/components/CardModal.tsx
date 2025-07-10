import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions, Button,
  Box,
  IconButton,
  Typography
} from '@mui/material';
import { Close as CloseIcon, Delete as DeleteIcon } from '@mui/icons-material';
import type { KanbanCard } from '../types/kanban';

interface CardModalProps {
  card: KanbanCard | null;
  open: boolean;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function CardModal({ card, open, onClose, onDelete }: CardModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  React.useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
    }
  }, [card]);

  const handleDelete = () => {
    if (card && card.id) {
      onDelete(card.id);
      onClose();
    }
  };


  if (!card) return null;

  return (
    <Dialog open={open}  maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">{card.title}</Typography>
        
        <IconButton onClick={() => onClose()} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Status: {card.status.toUpperCase()}
          </Typography>
        </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Description:
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {card.description || 'Aucune description'}
            </Typography>
          </Box>
        
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'space-between' }}>
        <Button
          onClick={handleDelete}
          color="error"
          startIcon={<DeleteIcon />}
        >
          Supprimer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
