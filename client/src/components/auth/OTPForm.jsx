import { useState } from 'react';
import axios from '../../services/api'; // Assuming this is your configured axios instance

export default function OTPForm() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);

  const handleSendOTP = async () => {
    try {
      await axios.post('/api/auth/send-otp', { phone }); // Changed to /api/auth/send-otp for consistency
      setStep(2);
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Failed to send OTP");
    }
  };

  const handleVerifyOTP = async () => {
    try {
      const { data } = await axios.post('/api/auth/verify-otp', { phone, otp }); // Changed to /api/auth/verify-otp
      localStorage.setItem('token', data.token);
      window.location.reload();
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert("Failed to verify OTP");
    }
  };

  return (
    <div className="otp-form">
      {step === 1 ? (
        <div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />
          <button onClick={handleSendOTP}>Send OTP</button>
        </div>
      ) : (
        <div>
          <input
            type="number"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
          />
          <button onClick={handleVerifyOTP}>Verify</button>
        </div>
      )}
    </div>
  );
}