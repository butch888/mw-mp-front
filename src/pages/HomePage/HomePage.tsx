import React from 'react';
import { Helmet } from 'react-helmet';
import { MainTitle } from './styled';

const HomePage: React.FC = () => {
  return (
    <>
    <Helmet>
      <title>Main - MW Marketplace</title>
    </Helmet>
      <MainTitle>Main - MW Marketplace</MainTitle>
    </>
  );
};

export default HomePage;