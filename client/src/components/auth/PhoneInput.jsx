import React, { useState } from 'react';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import axios from '../../services/api'; // Assuming you'll use your configured axios instance

const PhoneNumberInput = ({ onOTPSent }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    try {
      setLoading(true);
      await axios.post('/api/auth/send-otp', { phone }); // Consistent API endpoint
      onOTPSent(phone);
    } catch (error) {
      console.error('Error sending OTP:', error);
      alert('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Phone Number</label>
        <PhoneInput
          international
          defaultCountry="IN"
          value={phone}
          onChange={setPhone}
          className="p-2 border rounded-md"
        />
      </div>
      <button
        onClick={handleSendOTP}
        disabled={!phone || loading}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Sending...' : 'Send OTP'}
      </button>
    </div>
  );
};

export default PhoneNumberInput;