import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Lock, Check, Zap, Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react'; 
import { DATA_MATERIAS } from './materias'; 
import './App.css';

function App() {
  const [materias, setMaterias] = useState(DATA_MATERIAS);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState(50);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const iframeRef = useRef(null);
  const currentTimeRef = useRef(0);
  const isInitialized = useRef(false);

  useEffect(() => {
    // Precargar fuentes góticas
    const link1 = document.createElement('link');
    link1.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&display=swap';
    link1.rel = 'stylesheet';
    
    const link2 = document.createElement('link');
    link2.href = 'https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap';
    link2.rel = 'stylesheet';
    
    document.head.appendChild(link1);
    document.head.appendChild(link2);
    
    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
    };
  }, []);

  // Lista de canciones
  const tracks = useMemo(() => [
    { 
      id: 'jwE5FG-pIdk', 
      title: 'Oiseaux de Proie', 
      artist: 'Alcest',
      duration: '7:50',
      image: 'https://i.ytimg.com/vi/jwE5FG-pIdk/hqdefault.jpg'
    },
    { 
      id: 'qoM6qDXw9Dw', 
      title: 'Embers', 
      artist: 'Lamb of God',
      duration: '4:57',
      image: 'https://i.ytimg.com/vi/qoM6qDXw9Dw/hqdefault.jpg'
    },
    { 
      id: 'ETtXtl-VXcY', 
      title: 'Song About An Angel', 
      artist: 'Sunny Day Real Estate',
      duration: '6:14',
      image: 'https://i.ytimg.com/vi/ETtXtl-VXcY/hqdefault.jpg'
    },
    { 
      id: 'iZPA-3v-Cj4', 
      title: 'Black Lily', 
      artist: 'Gazpacho',
      duration: '3:45',
      image: 'https://i.ytimg.com/vi/iZPA-3v-Cj4/hqdefault.jpg'
    },
    { 
      id: 'SMdJtTWV8nw', 
      title: 'All Hallows Grieve', 
      artist: 'Swallow the Sun',
      duration: '5:37',
      image: 'https://i.ytimg.com/vi/SMdJtTWV8nw/hqdefault.jpg'
    },
    { 
      id: 'T1lBFlObLmc', 
      title: 'Calvary Song', 
      artist: 'Elliott',
      duration: '5:14',
      image: 'https://i.ytimg.com/vi/T1lBFlObLmc/hqdefault.jpg'
    },
    { 
    id: 'Z2MAtoXfLoI', 
    title: 'All the Angels (Live Demo)', 
    artist: 'My Chemical Romance',
    duration: '3:13',
    image: 'https://i.ytimg.com/vi/Z2MAtoXfLoI/hqdefault.jpg'
  },
  { 
    id: 'tUGroTVe8_M', 
    title: 'Compromise', 
    artist: 'Saturate',
    duration: '4:07',
    image: 'https://i.ytimg.com/vi/tUGroTVe8_M/hqdefault.jpg'
  },
  { 
    id: '967oz5kxc2s', 
    title: 'Marans ritt', 
    artist: 'Vulkan',
    duration: '3:17',
    image: 'https://i.ytimg.com/vi/967oz5kxc2s/hqdefault.jpg'
  },
  { 
    id: 'LXOnIDo-PP4', 
    title: 'Dusk (Dark Is Descending)', 
    artist: 'Anathema',
    duration: '6:00',
    image: 'https://i.ytimg.com/vi/LXOnIDo-PP4/hqdefault.jpg'
  },
  { 
    id: '20BvA09o9tA', 
    title: 'In Fear and Faith', 
    artist: 'Circa Survive',
    duration: '3:35',
    image: 'https://i.ytimg.com/vi/20BvA09o9tA/hqdefault.jpg'
  },
  { 
    id: '2qSPD_h0KQ4', 
    title: 'Arriving Somewhere But Not Here',
    artist: 'Porcupine Tree',
    duration: '12:02',
    image: 'https://i.ytimg.com/vi/2qSPD_h0KQ4/hqdefault.jpg'
  },
  { 
    id: '95u-p6f6ors', 
    title: 'Demons Sing Love Songs', 
    artist: 'Unwound',
    duration: '4:03',
    image: 'https://i.ytimg.com/vi/95u-p6f6ors/hqdefault.jpg'
  }
  ], []);

  // Inicializar el iframe solo una vez
  useEffect(() => {
    if (!isInitialized.current && iframeRef.current) {
      iframeRef.current.src = `https://www.youtube.com/embed/${tracks[0].id}?enablejsapi=1&origin=${window.location.origin}&autoplay=0&controls=0&modestbranding=1&rel=0`;
      isInitialized.current = true;
    }
  }, [tracks]);

  // Obtener tiempo actual del video
  const getCurrentTime = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: 'getCurrentTime',
        args: []
      }), '*');
    }
  };

  // Buscar a un tiempo específico
  const seekTo = (seconds) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: 'seekTo',
        args: [seconds, true]
      }), '*');
    }
  };

  // Cargar una nueva canción
  const loadTrack = (trackId, startAt = 0) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: 'loadVideoById',
        args: [trackId, startAt]
      }), '*');
    }
  };

  const toggleMusic = () => {
    const newPlayingState = !musicPlaying;
    
    if (newPlayingState) {
      // REANUDAR: Primero restaurar el tiempo si tenemos uno guardado
      if (currentTimeRef.current > 0) {
        seekTo(currentTimeRef.current);
        
        // Pequeño delay antes de play para asegurar que seekTo se aplique
        setTimeout(() => {
          if (iframeRef.current && iframeRef.current.contentWindow) {
            iframeRef.current.contentWindow.postMessage(JSON.stringify({
              event: 'command',
              func: 'playVideo',
              args: []
            }), '*');
          }
        }, 100);
      } else {
        // Si no hay tiempo guardado, simplemente reproducir
        if (iframeRef.current && iframeRef.current.contentWindow) {
          iframeRef.current.contentWindow.postMessage(JSON.stringify({
            event: 'command',
            func: 'playVideo',
            args: []
          }), '*');
        }
      }
    } else {
      // PAUSAR: Guardar el tiempo actual antes de pausar
      getCurrentTime();
      
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(JSON.stringify({
          event: 'command',
          func: 'pauseVideo',
          args: []
        }), '*');
      }
    }
    
    setMusicPlaying(newPlayingState);
  };

  const nextTrack = () => {
    // Guardar tiempo actual antes de cambiar
    getCurrentTime();
    
    setCurrentTrack((prev) => {
      const newTrack = (prev + 1) % tracks.length;
      
      // Cambiar a la nueva canción comenzando desde 0
      setTimeout(() => {
        loadTrack(tracks[newTrack].id, 0);
        currentTimeRef.current = 0; // Resetear tiempo para nueva canción
        
        // Si estaba reproduciendo, continuar después de cambiar
        if (musicPlaying) {
          setTimeout(() => {
            if (iframeRef.current && iframeRef.current.contentWindow) {
              iframeRef.current.contentWindow.postMessage(JSON.stringify({
                event: 'command',
                func: 'playVideo',
                args: []
              }), '*');
            }
          }, 800);
        }
      }, 200);
      
      return newTrack;
    });
  };

  const prevTrack = () => {
    // Guardar tiempo actual antes de cambiar
    getCurrentTime();
    
    setCurrentTrack((prev) => {
      const newTrack = (prev - 1 + tracks.length) % tracks.length;
      
      setTimeout(() => {
        loadTrack(tracks[newTrack].id, 0);
        currentTimeRef.current = 0; // Resetear tiempo para nueva canción
        
        if (musicPlaying) {
          setTimeout(() => {
            if (iframeRef.current && iframeRef.current.contentWindow) {
              iframeRef.current.contentWindow.postMessage(JSON.stringify({
                event: 'command',
                func: 'playVideo',
                args: []
              }), '*');
            }
          }, 800);
        }
      }, 200);
      
      return newTrack;
    });
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: 'setVolume',
        args: [newVolume]
      }), '*');
    }
  };

  const changeTrack = (index) => {
    // Guardar tiempo actual antes de cambiar
    getCurrentTime();
    
    setCurrentTrack(index);
    
    setTimeout(() => {
      loadTrack(tracks[index].id, 0);
      currentTimeRef.current = 0; // Resetear tiempo para nueva canción
      
      // Si estaba reproduciendo, continuar
      if (musicPlaying) {
        setTimeout(() => {
          if (iframeRef.current && iframeRef.current.contentWindow) {
            iframeRef.current.contentWindow.postMessage(JSON.stringify({
              event: 'command',
              func: 'playVideo',
              args: []
            }), '*');
          }
        }, 800);
      }
    }, 200);
  };

  // Escuchar mensajes de YouTube para obtener el tiempo actual
  useEffect(() => {
    const handleMessage = (event) => {
      try {
        if (event.data && typeof event.data === 'string') {
          const data = JSON.parse(event.data);
          if (data.event === 'infoDelivery' && data.info && typeof data.info.currentTime === 'number') {
            currentTimeRef.current = data.info.currentTime;
          }
        }
      } catch (e) {
        // Ignorar errores de parseo
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const completarMateria = (id) => {
    let nuevasMaterias = materias.map(m => {
      if (m.id === id) {
        const nuevoEstado = m.estado === "completada" ? "disponible" : "completada";
        return { ...m, estado: nuevoEstado };
      }
      return m;
    });

    const bloquearDependientes = (idMateria) => {
      nuevasMaterias = nuevasMaterias.map(m => {
        if (m.req.includes(idMateria) && m.estado !== "bloqueado") {
          return { ...m, estado: "bloqueado" };
        }
        return m;
      });

      nuevasMaterias.forEach(m => {
        if (m.estado === "bloqueado" && m.req.includes(idMateria)) {
          bloquearDependientes(m.id);
        }
      });
    };

    const materiaModificada = nuevasMaterias.find(m => m.id === id);
    if (materiaModificada && materiaModificada.estado === "disponible") {
      bloquearDependientes(id);
    }

    const actualizadas = nuevasMaterias.map(m => {
      if (m.estado === "bloqueado") {
        const listos = m.req.every(rid => {
          const reqMat = nuevasMaterias.find(x => x.id === rid);
          return reqMat ? reqMat.estado === "completada" : true;
        });
        if (listos) return { ...m, estado: "disponible" };
      }
      return m;
    });
    setMaterias(actualizadas);
  };

  return (
    <div className="bat-container">
      {/* LLUVIA DE MURCIÉLAGOS */}
      <div className="snowflakes">
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
        <div className="snowflake"><img src="https://media.tenor.com/fU-lYcf2_UQAAAAi/bat.gif" alt="bat" /></div>
      </div>

      {/* REPRODUCTOR DE MÚSICA COMPLETO */}
      <div className={`music-player-container ${isExpanded ? 'expanded' : 'collapsed'}`}>
        {/* Iframe con API de YouTube */}
        <iframe
          ref={iframeRef}
          title="YouTube player"
          width="0"
          height="0"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ display: 'none' }}
        ></iframe>

        <div className="music-player">
          {/* Cabecera del reproductor */}
          <div className="player-header" onClick={() => setIsExpanded(!isExpanded)}>
            <div className="player-title">
              <img 
                 src="/images/logo-music.png"
                 alt="Music Icon"
                 className="player-icon-image"
                 style={{
                   width: '24px',
                   height: '24px',
                   filter: 'brightness(0.9) sepia(1) hue-rotate(340deg) saturate(3)'
                 }}
               />
                <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 'bold' }}>
                Music Player
              </span>
            </div>
            <div className="expand-toggle">
              {isExpanded ? '▲' : '▼'}
            </div>
          </div>

          {/* Contenido expandible */}
          {isExpanded && (
            <div className="player-content">
              {/* Información de la canción */}
              <div className="track-info-large">
                <div className="album-art">
                  <div className="album-art-image">
                    <img
                      src={tracks[currentTrack].image}
                      alt={`${tracks[currentTrack].title} cover`}
                      className='album-cover'
                    />
                  </div>
                </div>
                <div className="track-details">
                  <h3 className="track-title">{tracks[currentTrack].title}</h3>
                  <p className="track-artist">{tracks[currentTrack].artist}</p>
                  <p className="track-duration">{tracks[currentTrack].duration}</p>
                </div>
              </div>

              {/* Controles principales */}
              <div className="player-controls">
                <button onClick={prevTrack} className="control-btn" title="Canción anterior">
                  <SkipBack size={20} />
                </button>
                
                <button onClick={toggleMusic} className="play-pause-btn" title={musicPlaying ? "Pausar" : "Reproducir"}>
                  {musicPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                
                <button onClick={nextTrack} className="control-btn" title="Siguiente canción">
                  <SkipForward size={20} />
                </button>
              </div>

              {/* Control de volumen */}
              <div className="volume-control">
                <Volume2 size={18} />
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={volume}
                  onChange={handleVolumeChange}
                  className="volume-slider"
                />
                <span className="volume-percentage">{volume}%</span>
              </div>

              {/* Lista de canciones */}
              <div className="playlist">
                <h4>Playlist</h4>
                <div className="track-list">
                  {tracks.map((track, index) => (
                    <div 
                      key={track.id}
                      className={`track-item ${index === currentTrack ? 'active' : ''}`}
                      onClick={() => {
                        changeTrack(index);
                      }}
                    >
                      <div className="track-thumbnail">
                        <img 
                          src={track.image} 
                          alt={track.title}
                          className="track-thumb"
                        />
                      </div>
                      <div className="track-info-small">
                        <div className="track-name">{track.title}</div>
                        <div className="track-artist-small">{track.artist}</div>
                      </div>
                      <div className="track-duration-small">{track.duration}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Barra inferior (siempre visible) CON PORTADA */}
          <div className="player-footer">
            <div className="footer-left">
              <div className="footer-album-art">
                <img
                  src={tracks[currentTrack].image}
                  alt={`${tracks[currentTrack].title} cover`}
                  className="footer-album-cover"
                />
              </div>
              <div className="footer-track-info">
                <span className="now-playing-text">
                  {musicPlaying ? '▶ Reproduciendo:' : '⏸ Pausado:'}
                </span>
                <span className="now-playing-track">
                  {tracks[currentTrack].title}
                </span>
              </div>
            </div>
            
            <div className="mini-controls">
              <button onClick={prevTrack} className="mini-btn" title="Anterior">
                <SkipBack size={16} />
              </button>
              <button onClick={toggleMusic} className="mini-btn" title={musicPlaying ? "Pausar" : "Reproducir"}>
                {musicPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button onClick={nextTrack} className="mini-btn" title="Siguiente">
                <SkipForward size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="bat-header">
        <h1>ANIMACIÓN DIGITAL</h1>
      </header>
      
      <main className="malla-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(numSem => {
          const sem = (
            <div key={`sem-${numSem}`} className="semestre-col">
              <div className="semestre-label">SEMESTRE {numSem}</div>
              {materias.filter(m => m.sem === numSem).map(m => (
                <div 
                  key={m.id} 
                  className={`materia-card ${m.estado} area-${m.area}`}
                  onClick={() => (m.estado === "disponible" || m.estado === "completada") && completarMateria(m.id)}
                >
                  <div className="card-inner">
                    <img 
                      src="https://64.media.tumblr.com/d563e0636285b3919ed8b477d9bbdcac/9a5e59d4a20102aa-6d/s75x75_c1/a514a5c93521064070370e2d5e814740c469827f.gifv" 
                      alt="bat" 
                      className={`bat-mini-icon ${m.estado === 'completada' ? 'completada' : ''}`}
                      style={{ width: '20px', height: '20px' }}
                    />
                    <span className="materia-nombre">{m.nombre}</span>
                    <div className="status-indicator">
                      {m.estado === "bloqueado" && <Lock size={14} color="#444" />}
                      {m.estado === "completada" && <Check size={18} strokeWidth={3} />}
                      {m.estado === "disponible" && <Zap size={14} fill="currentColor" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );

          const elements = [];
          if (numSem === 1) {
            elements.push(
              <div key="licenciado-bar" className="vertical-bar inline licenciado">LICENCIADO(A) EN ANIMACIÓN DIGITAL</div>
            );
          }

          if (numSem === 9) {
            elements.push(
              <div key="titulo-bar" className="vertical-bar inline titulo">TÍTULO PROFESIONAL: REALIZADOR(A) EN CINE-ANIMACIÓN</div>
            );
          }

          elements.push(sem);
          return elements;
        })}
      </main>
    </div>
  );
}

export default App;