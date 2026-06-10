import { useState } from 'react';
import { User, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function LeadForm() {
  const [formData, setFormData] = useState({ nome: '', email: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  // URL de Produção do n8n que usei no Postman
  const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook/7bff6c78-286c-4c43-a183-dba82f6b5e3a';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    if (!formData.email.includes('@')) {
      setStatus({ loading: false, success: false, error: 'Por favor, insira um e-mail válido.' });
      return;
    }

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar os dados para o servidor.');
      }

      // Se o n8n respondeu 200 OK (Workflow was started)
      setStatus({ loading: false, success: true, error: null });
      setFormData({ nome: '', email: '' }); // Limpa o formulário
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message || 'Erro de conexão.' });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl backdrop-blur-md">
        
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">Fique por dentro</h2>
          <p className="mt-1 text-sm text-slate-400">Inscreva-se para receber atualizações instantâneas.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
              Nome Completo
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <User size={18} />
              </span>
              <input
                type="text"
                name="nome"
                required
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: João Silva"
                className="w-full rounded-lg border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
              E-mail
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="joao@exemplo.com"
                className="w-full rounded-lg border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status.loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
          >
            {status.loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>Enviar Inscrição</span>
                <Send size={14} />
              </>
            )}
          </button>
        </form>

        {status.success && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-400">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>Sucesso! Seu cadastro foi processado e enviado.</span>
          </div>
        )}

        {status.error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-400">
            <AlertCircle size={18} className="shrink-0" />
            <span>{status.error}</span>
          </div>
        )}

      </div>
    </div>
  );
}