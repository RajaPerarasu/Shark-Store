import React, { useEffect, useState } from 'react';
import { GameCanvas } from '../game/GameCanvas';
import type { Mission } from '../types';
import { api } from '../services/api';

export const PlayGamePage: React.FC = () => {
  const [activeMission, setActiveMission] = useState<Mission | null>(null);

  useEffect(() => {
    api.get<Mission[]>('/missions')
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setActiveMission(res.data[0]);
        }
      })
      .catch(() => {
        // Fallback mission data if backend fetching fails
        setActiveMission({
          id: 1,
          gameId: 1,
          title: 'Mission 01 — Blackout',
          description: 'Infiltrate the abandoned cyber district and disable the enemy communication tower.',
          difficulty: 'EASY',
          xpReward: 350,
          coinReward: 150,
          status: 'ACTIVE',
        });
      });
  }, []);

  return <GameCanvas activeMission={activeMission} />;
};
