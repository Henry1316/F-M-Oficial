import React from 'react';
import {ErrorBoundary} from './components/ErrorBoundary.jsx';
import App from './App.jsx';
import {Avisos} from './components/UI.jsx';

import ReactDOM from 'react-dom/client';
import './styles/index.css';
ReactDOM.createRoot(document.getElementById("root")).render(<><ErrorBoundary><App/></ErrorBoundary><Avisos/></>);
