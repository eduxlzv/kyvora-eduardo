document.addEventListener("DOMContentLoaded", function () {
    const formAtivo = document.getElementById("formAtivo");
    const btnLimpar = document.getElementById("btnLimpar");
    const alertaFeedback = document.getElementById("alertaFeedback");
    const badgeModo = document.getElementById("badgeModo");
    const tituloPagina = document.getElementById("tituloPagina");
  
    // Sliders de Telemetria
    const tempCpu = document.getElementById("tempCpu");
    const valTempCpu = document.getElementById("valTempCpu");
    const usoCpu = document.getElementById("usoCpu");
    const valUsoCpu = document.getElementById("valUsoCpu");
    const saudeDisco = document.getElementById("saudeDisco");
    const valSaudeDisco = document.getElementById("valSaudeDisco");
  
    // Atualiza indicadores visuais dos sliders em tempo real
    function atualizarIndicadoresTelemetria() {
      const temp = parseInt(tempCpu.value, 10);
      valTempCpu.textContent = temp + " °C";
      valTempCpu.className = "fw-bold " + (temp >= 80 ? "text-danger" : temp >= 70 ? "text-warning" : "text-primary");
  
      const uso = parseInt(usoCpu.value, 10);
      valUsoCpu.textContent = uso + " %";
      valUsoCpu.className = "fw-bold " + (uso >= 85 ? "text-danger" : "text-primary");
  
      const saude = parseInt(saudeDisco.value, 10);
      valSaudeDisco.textContent = saude + " %";
      valSaudeDisco.className = "fw-bold " + (saude < 50 ? "text-danger" : saude < 75 ? "text-warning" : "text-success");
    }
  
    tempCpu.addEventListener("input", atualizarIndicadoresTelemetria);
    usoCpu.addEventListener("input", atualizarIndicadoresTelemetria);
    saudeDisco.addEventListener("input", atualizarIndicadoresTelemetria);
  
    // Deteta modo de edição via parâmetro URL (?id=PAT-2026-0142)
    const params = new URLSearchParams(window.location.search);
    const ativoId = params.get("id");
  
    if (ativoId) {
      tituloPagina.textContent = "Editar Ativo — " + ativoId;
      badgeModo.textContent = "Modo: Edição de Registo";
      badgeModo.classList.remove("bg-light", "text-dark");
      badgeModo.classList.add("bg-warning", "text-dark");
      carregarDadosSimulados(ativoId);
    }
  
    // Simula carregamento de dados existentes para edição
    function carregarDadosSimulados(id) {
      const ativosGuardados = JSON.parse(localStorage.getItem("kyvora_ativos") || "{}");
      const dados = ativosGuardados[id] || {
        codigoPatrimonio: id,
        hostname: "LAB01-WS04",
        statusOperacional: "alerta",
        unidadeEducacional: "Unidade Sede — Laboratório de Design e Dev",
        sistemaOperacional: "Windows 11 Pro 64-bit",
        processador: "Intel Core i7-12700",
        memoriaRam: 32,
        armazenamento: "SSD NVMe 1TB",
        placaVideo: "NVIDIA RTX 3060 12GB",
        ultimaManutencao: "2026-09-15",
        tempCpu: 76,
        usoCpu: 68,
        saudeDisco: 74,
        perfis: ["Design Gráfico", "Desenvolvimento de Software", "Administrativo / Office"],
        observacoesManutencao: "Limpeza interna preventiva realizada. Monitorizar temperatura sob carga elevada."
      };
  
      document.getElementById("codigoPatrimonio").value = dados.codigoPatrimonio;
      document.getElementById("codigoPatrimonio").readOnly = true;
      document.getElementById("hostname").value = dados.hostname;
      document.getElementById("statusOperacional").value = dados.statusOperacional;
      document.getElementById("unidadeEducacional").value = dados.unidadeEducacional;
      document.getElementById("sistemaOperacional").value = dados.sistemaOperacional || "";
      document.getElementById("processador").value = dados.processador;
      document.getElementById("memoriaRam").value = dados.memoriaRam;
      document.getElementById("armazenamento").value = dados.armazenamento;
      document.getElementById("placaVideo").value = dados.placaVideo || "";
      document.getElementById("ultimaManutencao").value = dados.ultimaManutencao || "";
      document.getElementById("observacoesManutencao").value = dados.observacoesManutencao || "";
  
      tempCpu.value = dados.tempCpu;
      usoCpu.value = dados.usoCpu;
      saudeDisco.value = dados.saudeDisco;
      atualizarIndicadoresTelemetria();
  
      document.querySelectorAll('input[type="checkbox"]').forEach(function (chk) {
        chk.checked = dados.perfis.includes(chk.value);
      });
    }
  
    // Submissão e validação Bootstrap 5.0.2
    formAtivo.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
  
      if (!formAtivo.checkValidity()) {
        formAtivo.classList.add("was-validated");
        exibirAlerta("Por favor, preencha todos os campos obrigatórios destacados.", "danger");
        return;
      }
  
      const perfisSelecionados = [];
      document.querySelectorAll('input[type="checkbox"]:checked').forEach(function (chk) {
        perfisSelecionados.push(chk.value);
      });
  
      const registroAtivo = {
        codigoPatrimonio: document.getElementById("codigoPatrimonio").value.trim(),
        hostname: document.getElementById("hostname").value.trim(),
        statusOperacional: document.getElementById("statusOperacional").value,
        unidadeEducacional: document.getElementById("unidadeEducacional").value.trim(),
        sistemaOperacional: document.getElementById("sistemaOperacional").value.trim(),
        processador: document.getElementById("processador").value.trim(),
        memoriaRam: parseInt(document.getElementById("memoriaRam").value, 10),
        armazenamento: document.getElementById("armazenamento").value.trim(),
        placaVideo: document.getElementById("placaVideo").value.trim(),
        ultimaManutencao: document.getElementById("ultimaManutencao").value,
        tempCpu: parseInt(tempCpu.value, 10),
        usoCpu: parseInt(usoCpu.value, 10),
        saudeDisco: parseInt(saudeDisco.value, 10),
        perfis: perfisSelecionados,
        observacoesManutencao: document.getElementById("observacoesManutencao").value.trim(),
        atualizadoEm: new Date().toISOString()
      };
  
      // Persistência local para integração entre telas
      const ativosGuardados = JSON.parse(localStorage.getItem("kyvora_ativos") || "{}");
      ativosGuardados[registroAtivo.codigoPatrimonio] = registroAtivo;
      localStorage.setItem("kyvora_ativos", JSON.stringify(ativosGuardados));
  
      formAtivo.classList.remove("was-validated");
      exibirAlerta(
        "Ativo <strong>" + registroAtivo.codigoPatrimonio + " (" + registroAtivo.hostname + ")</strong> guardado com sucesso!",
        "success"
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  
    // Limpar formulário
    btnLimpar.addEventListener("click", function () {
      formAtivo.reset();
      formAtivo.classList.remove("was-validated");
      document.getElementById("codigoPatrimonio").readOnly = false;
      tempCpu.value = 58;
      usoCpu.value = 42;
      saudeDisco.value = 92;
      atualizarIndicadoresTelemetria();
      alertaFeedback.classList.add("d-none");
    });
  
    function exibirAlerta(mensagem, tipo) {
      alertaFeedback.className = "alert alert-" + tipo + " mb-4";
      alertaFeedback.innerHTML = mensagem;
      alertaFeedback.classList.remove("d-none");
    }
  
    atualizarIndicadoresTelemetria();
  });