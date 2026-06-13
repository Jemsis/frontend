// ==========================================================================
// AMAUTA MED - CHATBOT INTERACTIVE LOGIC (VERSIÓN MEJORADA)
// ==========================================================================

// ==========================================================================
// CONFIGURACIÓN DE LA CONEXIÓN
// ==========================================================================
// Usar el backend seguro local (FastAPI) para consumir Groq y la base de datos RAG médica.
const USE_BACKEND = true;
// Variable para almacenar el ID de la sesión actual
let currentSessionId = sessionStorage.getItem('amauta_session_id') || null;

// ✅ IMPORTANTE: Detectar automáticamente la URL del backend
const BACKEND_URL = window.location.origin;  // Esto dará https://amauta2-0-2.onrender.com

// Variables globales para el menú móvil
let menuOpen = false;
let mobileMenuBtn = null;
let sidebar = null;
let menuOverlay = null;

document.addEventListener('DOMContentLoaded', () => {
  const chatContainer = document.querySelector('.chat-container');
  const chatInput = document.querySelector('textarea');
  const sendBtn = document.querySelector('.btn-send');

  // ==========================================================================
  // INICIALIZAR MENÚ MÓVIL (desde el CSS/HTML)
  // ==========================================================================
  mobileMenuBtn = document.getElementById('mobileMenuBtn');
  sidebar = document.getElementById('sidebar');
  menuOverlay = document.getElementById('menuOverlay');

  function openMenu() {
    menuOpen = true;
    if (sidebar) sidebar.classList.add('mobile-open');
    if (menuOverlay) menuOverlay.classList.add('active');
    if (mobileMenuBtn) mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
  }

  function closeMenu() {
    menuOpen = false;
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (menuOverlay) menuOverlay.classList.remove('active');
    if (mobileMenuBtn) mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
  }

  function toggleMenu() {
    if (menuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener('click', closeMenu);
  }

  // Cerrar menú al redimensionar a desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && menuOpen) {
      closeMenu();
    }
  });

  // ==========================================================================
  // FUNCIONES DEL CHAT
  // ==========================================================================
  
  if (chatInput) {
    chatInput.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', handleSendMessage);
  }

  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    });
  }

  function handleSendMessage() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;

    appendUserMessage(text);

    chatInput.value = '';
    chatInput.style.height = 'auto';
    scrollToBottom();

    if (USE_BACKEND) {
      callRealAIResponse(text);
    } else {
      simulateAIResponse(text);
    }
  }

  function appendUserMessage(text) {
    if (!chatContainer) return;
    const userMsgHTML = `
      <div class="message user-message" style="animation: fadeIn 0.3s ease;">
        <div class="message-content user-content">
          <p>${escapeHTML(text)}</p>
        </div>
      </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', userMsgHTML);
  }

  function simulateAIResponse(userText) {
    if (!chatContainer) return;
    const typingID = 'typing-' + Date.now();
    const typingHTML = `
      <div class="message ai-message" id="${typingID}" style="animation: fadeIn 0.3s ease;">
        <div class="ai-avatar">
          <img src="assets/amauta-logo.png" alt="AI">
        </div>
        <div class="message-content ai-content" style="padding: 16px;">
          <p style="margin: 0; color: var(--text-muted);"><em>Consultando base de conocimientos médicos (KB Fabrizzio)...</em></p>
        </div>
      </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', typingHTML);
    scrollToBottom();

    setTimeout(() => {
      const typingIndicator = document.getElementById(typingID);
      if (typingIndicator) typingIndicator.remove();

      const aiResponseHTML = `
        <div class="message ai-message" style="animation: fadeIn 0.3s ease;">
          <div class="ai-avatar">
            <img src="assets/amauta-logo.png" alt="AI">
          </div>
          <div class="message-content ai-content">
            <div class="ai-header-title">AMAUTA ANALYSIS</div>
            <p>De acuerdo a la consulta: "<em>${escapeHTML(userText)}</em>", he revisado nuestra base de conocimientos (KB).</p>
            <p><strong>Alineamiento con guías clínicas:</strong></p>
            <ul class="clinical-list">
              <li>Identificación de factores de riesgo según protocolos vigentes.</li>
              <li>Elaboración de diagnóstico diferencial priorizado.</li>
              <li>Recomendación terapéutica basada en medicina basada en evidencia (MBE).</li>
            </ul>
            <p><em>(Nota: Esta es una máscara visual de prueba para experimentar la fluidez de la interfaz antes de conectar la API final).</em></p>
            <div class="ai-footer-tags">
              <span class="tag"><span class="material-symbols-outlined">menu_book</span> KB: Fabrizzio Medical DB</span>
              <span class="tag"><span class="material-symbols-outlined">verified</span> Fluidez de UI probada</span>
            </div>
          </div>
        </div>
      `;

      chatContainer.insertAdjacentHTML('beforeend', aiResponseHTML);
      scrollToBottom();
    }, 1500);
  }

  // ==========================================================================
  // CONEXIÓN SEGURA CON EL BACKEND LOCAL (FastAPI + Groq + RAG)
  // ==========================================================================
  async function callRealAIResponse(userText) {
    if (!chatContainer) return;
    const typingID = 'typing-' + Date.now();
    const typingHTML = `
      <div class="message ai-message" id="${typingID}" style="animation: fadeIn 0.3s ease;">
        <div class="ai-avatar">
          <img src="assets/amauta-logo.png" alt="AI">
        </div>
        <div class="message-content ai-content" style="padding: 16px;">
          <p style="margin: 0; color: var(--text-muted);"><em>AMAUTA MED está procesando tu consulta clínica (vía backend)...</em></p>
        </div>
      </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', typingHTML);
    scrollToBottom();

    try {
      // ✅ Usar la URL completa del backend
      const apiUrl = `${BACKEND_URL}/chat`;
      console.log("Llamando a:", apiUrl);  // Para depuración
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: "doctor_sergio",
          message: userText,
          session_id: currentSessionId
        })
      });

      console.log("Respuesta del servidor:", response.status);  // Para depuración

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const data = await response.json();

      if (data.session_id) {
        currentSessionId = data.session_id;
        sessionStorage.setItem('amauta_session_id', data.session_id);
      }

      let aiText = data.reply || data.message || "Lo siento, no pude procesar tu solicitud.";

      aiText = escapeHTML(aiText);
      aiText = aiText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      aiText = aiText.replace(/\*(.*?)\*/g, '<em>$1</em>');
      aiText = aiText.replace(/\n/g, '<br>');

      const typingIndicator = document.getElementById(typingID);
      if (typingIndicator) typingIndicator.remove();

      const aiResponseHTML = `
        <div class="message ai-message" style="animation: fadeIn 0.3s ease;">
          <div class="ai-avatar">
            <img src="assets/amauta-logo.png" alt="AI">
          </div>
          <div class="message-content ai-content">
            <div class="ai-header-title">AMAUTA ANALYSIS</div>
            <p>${aiText}</p>
            <div class="ai-footer-tags">
              <span class="tag"><span class="material-symbols-outlined">shield</span> Backend Seguro (Groq Llama-3.3)</span>
            </div>
          </div>
        </div>
      `;
      chatContainer.insertAdjacentHTML('beforeend', aiResponseHTML);
      scrollToBottom();

    } catch (error) {
      console.error("Error detallado al conectar con el backend:", error);
      const typingIndicator = document.getElementById(typingID);
      if (typingIndicator) typingIndicator.remove();

      const errorHTML = `
        <div class="message ai-message" style="animation: fadeIn 0.3s ease;">
          <div class="ai-avatar" style="background: #ef4444;">
            <span class="material-symbols-outlined" style="color:white; font-size: 20px;">error</span>
          </div>
          <div class="message-content ai-content" style="border-color: #fca5a5;">
              <p style="color: #b91c1c;"><strong>Error de conexión con el backend:</strong> No se pudo contactar al servidor clínico en <code>/chat</code>.</p>
            <p style="color: var(--text-secondary); margin-top: 8px; font-size: 0.85rem;">
              Verifica que el servidor backend esté corriendo en Render.
              <br>Si el problema persiste, contacta al administrador.
            </p>
          </div>
        </div>
      `;
      chatContainer.insertAdjacentHTML('beforeend', errorHTML);
      scrollToBottom();
    }
  }

  function scrollToBottom() {
    if (!chatContainer) return;
    chatContainer.scrollTo({
      top: chatContainer.scrollHeight,
      behavior: 'smooth'
    });
  }

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g,
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
});

// Estilos adicionales para animaciones (si no existen en CSS)
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);