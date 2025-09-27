import { lazy } from "react";
import { Route, Navigate, Routes, useLocation } from "react-router-dom";

import { checkPathMatch, path } from './helpers'


const AccountSettingsPage = lazy(() => import("../pages/AccountSettingsPage"));

const PrivateRoutes: React.FC = () => {
  const location = useLocation();
  
    const isMath = checkPathMatch(location.pathname, path)
  
    return (
      <Routes>
        <Route path={path.accountSettings} element={<AccountSettingsPage />} />
        <Route path="*" element={!isMath ? <Navigate to={path.home}/> : null}  />
      </Routes>
    );
};

export default PrivateRoutes   

