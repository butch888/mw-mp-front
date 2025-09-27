import React, { lazy } from "react";
import { Route, Navigate, Routes, useLocation } from "react-router-dom";

import { checkPathMatch, path } from './helpers'

const HomePage = lazy(() => import("../pages/HomePage/"));
const ProductDetailsPage = lazy(() => import("../pages/ProductDetailsPage"));

const PublicRoutes: React.FC = () => {
  const location = useLocation();

  const isMath = checkPathMatch(location.pathname, path)

  return (
    <Routes>
      <Route path={path.home} element={<HomePage />} />
      <Route path={path.productDetails} element={<ProductDetailsPage />} />
      <Route path="*" element={!isMath ? <Navigate to={path.home}/> : null}  />
    </Routes>
  );
};

export default PublicRoutes