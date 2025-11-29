import React, { useEffect } from 'react';

const Test = () => {
  useEffect(() => {
    throw new Error('Sentry test error!');
  }, []);
  
  return <div>test</div>;
};

export default Test;
