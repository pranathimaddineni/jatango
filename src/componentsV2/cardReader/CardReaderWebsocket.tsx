import React, { useState, useEffect, FC } from 'react';

interface CardReaderWebsocketProps {
  onMount?: () => any;
  onSuccess?: () => void;
  onFailure?: () => void;
}

const CardReaderWebsocket: FC<CardReaderWebsocketProps> = ({ onMount, onSuccess, onFailure }) => {
  const [messages, setMessages] = useState<string>('');
  const [socket, setSocket] = useState<any>(null)

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_CARD_READER_WS) {
      const ws = new WebSocket(process.env.NEXT_PUBLIC_CARD_READER_WS);

      // Set up event listeners for the WebSocket
      ws.onopen = () => {
        onMount?.();
      };

      ws.onmessage = (event) => {
        const res = event.data;
        setMessages(res);
        if (res.includes('Payment Succeeded')) {
          onSuccess?.();
        } else if (res.includes('Payment Failed')) {
          onFailure?.();
        }
      };

      ws.onclose = () => {
        console.log('Disconnected from the WebSocket');
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      // Save the WebSocket instance to the state
      setSocket(ws);
    }
  }, []);

  useEffect(() => {
    // close websocket when unmounting
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, []);

  return <></>;
};

export default CardReaderWebsocket;