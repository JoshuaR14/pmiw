//https://youtu.be/I28SBuCknEE

let menu;
let miFuente;
let estado;
let Fondosp = [];
let grito;
let sonidoSonado = false;
let Spring;
let chica;
let tiempo;
let sangre;
let freddy;
let ejeY;
let HomeY;
let volver = false;
let siguiente = false;
let sonidoClick;
let pasos;
let pasosSonando = false;

function preload() {
  // Carga del arreglo de imágenes de fondo
  for (let i = 0; i < 12; i++) {
    Fondosp[i] = loadImage("assets/IMG/foto" + i + ".png");
  }

  menu = loadImage("assets/IMG/menu0.gif");
  miFuente = loadFont("assets/fuente/FiveFontsatFreddy's-Regular.ttf");
  sangre = loadImage("assets/IMG/sangre.gif");
  
  // Carga de sonidos
  grito = loadSound("assets/musica/grito.wav");
  sonidoClick = loadSound("assets/musica/fnafclick.wav");
  pasos = loadSound("assets/musica/corre.wav");
  
  // Animatrónicos
  Spring = loadImage("assets/Susto/Spring.gif");
  chica = loadImage("assets/Susto/chica.gif");
  freddy = loadImage("assets/Susto/freddy.gif");
}

function setup() {
  createCanvas(800, 450);
  textFont(miFuente);
  textSize(32);
  estado = 0;
  tiempo = 0;
  ejeY = 600;
  HomeY = 1100;
}

function draw() {
  background(0);
  textAlign(LEFT, BASELINE);

  // ESTADO 0 == MENU
  if (estado == 0) {
    image(menu, 0, 0, 800, 450);
    fill(0);
    rect(0, 438, 32, 12);
    textSize(32);
    fill(255);
    text("Five Nights at Freddy's", width / 4, height / 4);
    textSize(24);
    text("Jugar", 40, 240);
    text("Créditos", 40, 280);
  }

  // ESTADO 1
  if (estado == 1) {
    image(Fondosp[0], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Un policía recibe un informe breve: un niño había desaparecido\nesa misma tarde. El último lugar donde alguien lo vio era frente\na una vieja pizzería que llevaba años cerrada.", 115, 350);
    textSize(16);
    text("Narrador...", 105, 300);
    dibujarBotonSiguiente();
  }

  // ESTADO 2
  if (estado == 2) {
    image(Fondosp[1], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Estaciona el patrullero sobre las líneas amarillas. El local está\ncompletamente a oscuras, pero se oye un zumbido eléctrico\ngrave.\nTe acercas a la única entrada principal de vidrio y la fuerzas\ncon cuidado para ingresar al complejo.", 115, 350);
    textSize(16);
    text("Narrador...", 105, 305);
    dibujarBotonSiguiente();
  }

  // ESTADO 3
  if (estado == 3) {
    image(Fondosp[2], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Camina con la linterna en mano sobre el piso de baldosas\najedrezadas. Las mesas largas con manteles blancos y globos\ncolgantes parecen congeladas en el tiempo. A lo lejos, sobre el\nescenario principal con el telón rojo LET'S PARTY!!!, las siluetas\nde los animatrónicos lo vigilan en silencio.", 115, 350);
    textSize(16);
    text("Narrador...", 105, 305);
    dibujarBotonSiguiente();
  }

  // ESTADO 4
  if (estado == 4) {
    image(Fondosp[3], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Te adentras por el pasillo inferior. El aire es pesado y huele a\nmetal oxidado. Las luces de emergencia parpadean débilmente,\nfrente a ti se encuentra un animatrónico sentado resguardando\nla puerta.", 115, 350);
    textSize(16);
    text("Narrador...", 105, 305);
    dibujarBoton(" Atravesar\nAnimatrónico", 290, 240, 145, 50);
    dibujarBoton(" Ir Hacia\nel Pasillo", 600, 240, 145, 50);
  }

  // ESTADO 5
  if (estado == 5) {
    image(Fondosp[4], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("CLANGG... CLANGG... Ruidos metálicos se escuchan desde la sala\nde la derecha. Y hacia adelante hay una computadora que\nprobablemente pueda ayudar...", 115, 350);
    textSize(16);
    text("Narrador...", 105, 305);
    dibujarBoton("   Ir a la sala\n  de seguridad", 195, 385, 140, 40);
    dibujarBoton("         Investigar\nsala de la derecha", 475, 385, 170, 40);
  }

  // ESTADO 6
  if (estado == 6) {
    image(Fondosp[5], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Te adentras en la antigua sala de seguridad. Allí se ven dos\nductos: en el de la derecha se escuchan ruidos metálicos y\nextraños, mientras que el de la izquierda permanece en completo\nsilencio.", 115, 350);
    textSize(16);
    text("Narrador...", 105, 305);
    dibujarBoton(" Entrar al ducto\n    Izquierdo", 130, 210, 145, 50);
    dibujarBoton(" Entrar al ducto\n    Derecho", 600, 210, 145, 50);
  }

  // ESTADO 7
  if (estado == 7) {
    image(Fondosp[6], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("El ducto estaba oscuro y sucio, pero al final del todo se\napreciaba una luz tenue...", 115, 350);
    textSize(16);
    text("Policía...", 105, 305);
    dibujarBotonSiguiente();
  }

  // ESTADO 8
  if (estado == 8) {
    image(Fondosp[7], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("¡¡El niño desaparecido!! estaba acostado en una esquina de la\nhabitación; parecía recién despierto de una siesta. Tomas al niño\ny se van hacia la salida...", 115, 350);
    textSize(16);
    text("Narrador...", 105, 300);
    dibujarBotonSiguiente();
  }

  // ESTADO 9
  if (estado == 9) {
    image(Fondosp[8], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Recorriendo la pizzería en silencio y con miedo, ya que tus manos\nestán ocupadas por el niño a upa, no tienes visión de nada en la\noscuridad, pero logras ver que en un pasillo al final de todo\n¡se ve una salida de emergencia! Contento quieres ir corriendo,\npero escuchas un sonido metálico y pesado acercándose detrás\nde ti... ¿qué vas a hacer?", 115, 336);
    textSize(16);
    text("Narrador...", 105, 300);
    dibujarBoton(" Esconderse\n bajo la mesa", 100, 210, 145, 50);
    dibujarBoton("   correr a\n la salida", 550, 210, 145, 50);
  }

  // ESTADO 10
  if (estado == 10) {
    image(Fondosp[10], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("Parece que lograron esconderse del animatrónico... ", 115, 336);
    textSize(16);
    text("Narrador...", 105, 300);

    if (millis() - tiempo >= 5000 && millis() - tiempo < 10000) {
      image(Fondosp[9], 0, 0, 800, 450);
      dibujarCuadroTexto();
      fill(255);
      textSize(15);
      text("*pisadas* *pisadas* *tensión*... *tensión*...  ", 115, 336);
      textSize(16);
      text("Narrador...", 105, 300);
      
      if (!pasosSonando && pasos) {
        pasos.play();
        pasosSonando = true;
      }
    }

    if (millis() - tiempo >= 10000) {
      image(Fondosp[10], 0, 0, 800, 450);
      dibujarCuadroTexto();
      fill(255);
      textSize(15);
      text("Parece que lograron perderle el rastro, es su momento para \nescapar... ", 115, 336);
      textSize(16);
      text("Narrador...", 105, 300);
    }

    if (millis() - tiempo >= 12000) {
      siguiente = true;
      dibujarBotonSiguiente();
    }
  }

  // ESTADO 11
  if (estado == 11) {
    image(Fondosp[11], 0, 0, 800, 450);
    dibujarCuadroTexto();
    fill(255);
    textSize(15);
    text("¡¡LOGRASTE SALIR!! Después de una noche llena de peligros, \nlograste rescatar al niño y sacarlo de aquella pizzería. \nAhora, de camino a casa, sabes que lo peor ya pasó. \nEl pequeño está a salvo y podrá reencontrarse con su familia. ", 115, 340);
    textSize(16);
    text("Narrador...", 105, 300);
    dibujarBotonSiguiente();
  }

  // JUMPSCARES
  if (estado == 21) {
    image(Spring, 0, 0, 800, 450);
    reproducirGrito();
    if (millis() - tiempo >= 4500) estado = 20;
  }

  if (estado == 22) {
    image(chica, 0, 0, 800, 450);
    reproducirGrito();
    if (millis() - tiempo >= 4500) estado = 20;
  }

  if (estado == 23) {
    image(freddy, 0, 0, 800, 450);
    reproducirGrito();
    if (millis() - tiempo >= 4500) estado = 20;
  }

  // GAME OVER
  if (estado == 20) {
    background(0);
    image(sangre, 0, 0, 800, 450);
    textSize(48);
    textAlign(CENTER, CENTER);
    fill(255);
    text("Game Over", width / 2, height / 2);
    textSize(28);
    text("Reiniciar", width / 2, 350);
  }

  // CREDITOS
  if (estado == 25) {
    background(0);
    textAlign(LEFT, BASELINE);
    fill(255);
    text("Trabajo Nº2 de Programación \npara medios interactivos orientada\na las tecnologías web.", width / 4, ejeY);
    text("Elaborado por:\nJoshua Romero Legajo: 125681/8. \nLujan Samudio Legajo: 125683/0.", width / 4, ejeY + 125);
    text("Comisión N2\nProfesor: Matias Jauregui Lorda.", width / 4, ejeY + 250);
    text("Basado en el juego: \nFive Nights at Freddy's.", width / 4, ejeY + 350);
    text("¡Gracias Por Su tiempo!", width / 4, ejeY + 425);
    
    textSize(36);
    text("Volver Al Menú", 230, HomeY);
    
    if (ejeY > -600) ejeY -= 1;
    if (HomeY > 260) HomeY -= 1;
    if (HomeY <= 260) volver = true;
  }

  // Coordenadas Mouse
  textAlign(LEFT, BASELINE);
  fill(255);
  stroke(0);
  textSize(20);
  text(mouseX + " " + mouseY, mouseX, mouseY);
}

function mousePressed() {
  // Inicia contexto de audio en caso de restricciones del navegador
  userStartAudio();

  if (sonidoClick && sonidoClick.isLoaded()) {
    sonidoClick.play();
  }

  // Botón Jugar (Estado 0)
  if (estado == 0 && mouseX > 40 && mouseX < 160 && mouseY > 215 && mouseY < 250) {
    estado = 1;
  }

  // Botón Créditos (Estado 0)
  if (estado == 0 && mouseX > 40 && mouseX < 180 && mouseY > 255 && mouseY < 290) {
    estado = 25;
    tiempo = millis();
    ejeY = 600;
    HomeY = 1100;
    volver = false;
  }

  // Botón Siguiente General
  if ((estado == 1 || estado == 2 || estado == 3 || estado == 7 || estado == 8 || (estado == 10 && siguiente)) &&
      mouseX > 690 && mouseX < 800 && mouseY > 390 && mouseY < 450) {
    estado++;
    siguiente = false;
    return;
  }

  // Estado Final
  if (estado == 11 && mouseX > 690 && mouseX < 800 && mouseY > 390 && mouseY < 450) {
    estado = 25;
    tiempo = millis();
    ejeY = 600;
    HomeY = 1100;
    volver = false;
  }

  // Opciones Estado 4
  if (estado == 4) {
    if (mouseX > 290 && mouseX < 435 && mouseY > 240 && mouseY < 290) {
      estado = 21;
      tiempo = millis();
      sonidoSonado = false;
    } else if (mouseX > 600 && mouseX < 745 && mouseY > 240 && mouseY < 290) {
      estado = 5;
    }
  }

  // Opciones Estado 5
  if (estado == 5) {
    if (mouseX > 195 && mouseX < 335 && mouseY > 385 && mouseY < 425) {
      estado = 6;
    } else if (mouseX > 475 && mouseX < 645 && mouseY > 385 && mouseY < 425) {
      estado = 23;
      tiempo = millis();
      sonidoSonado = false;
    }
  }

  // Opciones Estado 6
  if (estado == 6) {
    if (mouseX > 130 && mouseX < 275 && mouseY > 210 && mouseY < 260) {
      estado = 7;
    } else if (mouseX > 600 && mouseX < 745 && mouseY > 210 && mouseY < 260) {
      estado = 22;
      tiempo = millis();
      sonidoSonado = false;
    }
  }

  // Opciones Estado 9
  if (estado == 9) {
    if (mouseX > 550 && mouseX < 695 && mouseY > 210 && mouseY < 260) {
      estado = 21;
      tiempo = millis();
      sonidoSonado = false;
    } else if (mouseX > 100 && mouseX < 245 && mouseY > 210 && mouseY < 260) {
      estado = 10;
      tiempo = millis();
      siguiente = false;
      pasosSonando = false;
    }
  }

  // Reiniciar desde Game Over (Estado 20)
  if (estado == 20) {
    if (mouseX > 300 && mouseX < 500 && mouseY > 320 && mouseY < 380) {
      reiniciar();
    }
  }

  // Volver al menú desde Créditos (Estado 25)
  if (estado == 25 && volver && mouseX > 200 && mouseX < 550 && mouseY > 220 && mouseY < 290) {
    estado = 0;
    volver = false;
  }
}

function reproducirGrito() {
  if (!sonidoSonado && grito) {
    grito.play();
    sonidoSonado = true;
  }
}

function reiniciar() {
  estado = 0;
  tiempo = 0;
  ejeY = 600;
  HomeY = 1100;
  sonidoSonado = false;
  pasosSonando = false;
  siguiente = false;
  textAlign(LEFT, BASELINE);
  if (grito && grito.isPlaying()) grito.stop();
  if (pasos && pasos.isPlaying()) pasos.stop();
}

function dibujarCuadroTexto() {
  fill(0, 120);
  stroke(0);
  rect(100, 300, 600, 130);
}

function dibujarBoton(txt, x, y, ancho, alto) {
  fill(0, 120);
  stroke(0);
  rect(x, y, ancho, alto);

  fill(255);
  noStroke();
  textSize(15);
  text(txt, x + 2, y + 30);
}

function dibujarBotonSiguiente() {
  textSize(16);
  fill(255);
  text("Siguiente", 705, 435);
  stroke(255);
  line(705, 430, 790, 430);
}
