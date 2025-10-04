// Import React and hooks for managing state and side effects
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Create a state variable `projectData` to store the project information
  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect is a React hook that runs side effects, such as fetching data
  useEffect(() => {
    // Fetch data from the backend API endpoint
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:4000';
    
    fetch(`${apiUrl}/api/project`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error al conectar con el backend');
        }
        return response.json();
      })
      .then((data) => {
        setProjectData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Render the UI
  return (
    <div className="App">
      <div className="container">
        {/* Header Section */}
        <header className="header">
          <div className="header-icon">🐳</div>
          <h1 className="title">Proyecto Docker Fullstack</h1>
          <p className="subtitle">Actividad #1 - Contenedores</p>
        </header>

        {/* Content Section */}
        <div className="content">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Cargando datos del backend...</p>
            </div>
          ) : error ? (
            <div className="error-card">
              <div className="error-icon">⚠️</div>
              <h3>Error de Conexión</h3>
              <p>{error}</p>
            </div>
          ) : projectData ? (
            <div className="project-card">
              <div className="card-header">
                <div className="badge">Proyecto Activo</div>
                <h2 className="project-name">{projectData.projectName}</h2>
              </div>
              
              <div className="card-body">
                <div className="info-row">
                  <div className="info-icon">👨‍🎓</div>
                  <div className="info-content">
                    <span className="info-label">Estudiante</span>
                    <span className="info-value">{projectData.studentName}</span>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon">📝</div>
                  <div className="info-content">
                    <span className="info-label">Descripción</span>
                    <span className="info-value">{projectData.projectDescription}</span>
                  </div>
                </div>

              </div>

              <div className="card-footer">
                <div className="tech-stack">
                  <span className="tech-badge">🐳 Docker</span>
                  <span className="tech-badge">⚛️ React</span>
                  <span className="tech-badge">🟢 Node.js</span>
                  <span className="tech-badge">🗄️ MySQL</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>🎓 Master en DevOps - Contenedores</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
