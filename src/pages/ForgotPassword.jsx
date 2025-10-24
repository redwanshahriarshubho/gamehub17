// ... (keep rest of file)
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    await resetPassword(email);
    setMessage('Password reset email sent! Check your Gmail inbox.');
    setTimeout(() => {
      window.open(`https://mail.google.com`, '_blank');
    }, 1500);
  } catch {
    setMessage('Failed to send reset email. Please try again.');
  } finally {
    setLoading(false);
  }
};
// ... (rest unchanged)