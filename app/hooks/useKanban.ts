import { useState, useEffect } from 'react';
import type { KanbanCard, KanbanStatus } from '../types/kanban';

const API_URL = 'http://localhost:3000/kanban';

export function useKanban() {
  const [cards, setCards] = useState<KanbanCard[]>([]);

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => setCards(data.map((card: any) => ({
        ...card,
        createdAt: new Date(card.createdAt)
      }))))
      .catch(error => console.error('Erreur lors du chargement des cartes:', error));
  }, []);

  const addCard = (title: string, description: string, status: KanbanStatus) => {
    const newCard: KanbanCard = {
      id: crypto.randomUUID(),
      title,
      description,
      status,
    };

    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newCard)
    })
      .then(response => response.json())
      .then(data => setCards(prev => [...prev, data]))
      .catch(error => console.error('Erreur lors de l\'ajout de la carte:', error));
  };

  const updateCard = (id: string, updates: Partial<KanbanCard>) => {
    setCards(prev => prev.map(card =>
      card.id === id ? { ...card, ...updates } : card
    ));
  };

  const moveCard = (id: string, newStatus: KanbanStatus) => {
    updateCard(id, { status: newStatus });
  };

  const deleteCard = (id: string) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
      .then(() => setCards(prev => prev.filter(card => card.id !== id)))
      .catch(error => console.error('Erreur lors de la suppression de la carte:', error));
  };

  const getCardsByStatus = (status: KanbanStatus) => {
    return cards.filter(card => card.status === status);
  };

  return {
    cards,
    addCard,
    updateCard,
    moveCard,
    deleteCard,
    getCardsByStatus
  };
}
