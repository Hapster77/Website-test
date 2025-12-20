body {
  margin: 0;
  background: black;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  font-family: monospace;
}

/* Dialogue box */
#dialogue-box {
  position: absolute;

  /* Size rules (bigger + readable, but controlled) */
  min-width: 260px;
  max-width: 500px;

  /* Appearance */
  background: rgba(0, 0, 0, 0.8);
  color: white;
  border: 1px solid white;
  padding: 14px;

  /* Text */
  font-size: 18px;
  line-height: 1.4;

  /* Interaction */
  cursor: pointer;
  user-select: none;

  /* ARG polish */
  transition: opacity 0.3s;
}
