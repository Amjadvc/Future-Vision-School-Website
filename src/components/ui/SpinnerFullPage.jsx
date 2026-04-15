import logo from '/assets/images/logos/logo.png';

function SpinnerFullPage() {
  return (
    <div className="bg-app-surface-white/40 fixed inset-0 z-50 flex items-center justify-center backdrop-blur-lg">
      <div className="flex items-center justify-center">
        <img
          src={logo}
          alt="logo"
          width="64"
          height="64"
          className="h-16 w-16 animate-bounce"
        />
      </div>
    </div>
  );
}

export default SpinnerFullPage;
