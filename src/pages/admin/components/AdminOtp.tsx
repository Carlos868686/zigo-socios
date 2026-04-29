import { useState, FormEvent, useRef, useEffect, KeyboardEvent } from 'react';

interface AdminOtpProps {
  email: string;
  onVerify: (otp: string) => Promise<boolean>;
  onBack: () => void;
  loading: boolean;
  error: string;
}

export default function AdminOtp({ email, onVerify, onBack, loading, error }: AdminOtpProps) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setDigits(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const otp = digits.join('');
    if (otp.length !== 6) return;
    await onVerify(otp);
  };

  const isComplete = digits.every((d) => d !== '');

  return (
    <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
            alt="Zigo"
            className="h-16 w-auto mx-auto mb-4 object-contain"
          />
          <h1 className="text-xl font-bold text-gray-900">Verificación en dos pasos</h1>
          <p className="text-sm text-gray-500 mt-1">Revisa tu correo electrónico</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 flex items-center justify-center bg-orange-100 rounded-lg">
              <i className="ri-mail-check-line text-orange-500 text-sm"></i>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Código de verificación</p>
              <p className="text-xs text-gray-400">Paso 2 de 2</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            Enviamos un código de 6 dígitos a{' '}
            <strong className="text-gray-900">{email}</strong>. Expira en 10 minutos.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 justify-center" onPaste={handlePaste}>
              {digits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-14 text-center text-xl font-bold border-2 rounded-xl text-gray-900 focus:outline-none focus:border-orange-400 transition-colors border-gray-200"
                />
              ))}
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">
                <i className="ri-error-warning-line text-red-500 text-sm flex-shrink-0"></i>
                <p className="text-red-600 text-xs">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !isComplete}
              className="whitespace-nowrap w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  Verificando...
                </>
              ) : (
                <>
                  <i className="ri-shield-check-line"></i>
                  Verificar y acceder
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBack}
              className="whitespace-nowrap w-full flex items-center justify-center gap-1.5 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xs"></i>
              Volver al inicio de sesión
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
