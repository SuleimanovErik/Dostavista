export const Header = () => {
  return (
    <>
      <header className="p-4 h-[64px] flex items-center justify-center bg-white/70 backdrop-blur-lg fixed w-full shadow-[0_10px_10px_-10px_rgba(33,35,38,0.1)] z-50">
        <div className="w-[72%] flex justify-between items-center max-[1247px]:w-[96%]">
          <div className="flex items-center gap-[10px]">
            <img
              src="/logo.svg"
              alt="Логотип"
              className="hidden max-[1116px]:hidden min-[1117px]:block"
            />
            <img
              src="/logoMobile.svg"
              alt="Логотип моб."
              className="block max-[1116px]:block min-[1117px]:hidden"
            />
            <div className="flex items-center">
              <img
                className="w-[19px]"
                src="https://static.thenounproject.com/png/335079-200.png"
                alt="Локация"
              />
              <div className="ml-[4px] text-[14px] font-medium">Кара Балта</div>
            </div>
          </div>
          <div className="flex items-center gap-[24px]">
            <nav className="flex gap-[24px] text-[15px] text-[#2d2928]">
              <div className="hover:text-[#ff3d81] transition-all duration-300 max-[883px]:hidden">
                Стать курьером
              </div>
              <div className="hover:text-[#ff3d81] transition-all duration-300 max-[776px]:hidden">
                Стать клиентом
              </div>
            </nav>
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              focusable="false"
              className="w-[24px] min-[774px]:hidden max-[775px]:block cursor-pointer"
              style={{
                color: "gray",
              }}
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3.054 8h17.892c.58 0 1.054.427 1.054.949v.102c0 .522-.474.949-1.054.949H3.054C2.474 10 2 9.573 2 9.051v-.102C2 8.427 2.474 8 3.054 8zm0 6h17.892c.58 0 1.054.427 1.054.949v.102c0 .522-.474.949-1.054.949H3.054C2.474 16 2 15.573 2 15.051v-.102c0-.522.474-.949 1.054-.949z"
              ></path>
            </svg>
            <button className="w-[192px] h-[32px] border-2 rounded-[4px] font-extrabold transition-colors duration-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 border-[#d5d4d4] text-[14px] max-[776px]:hidden">
              Вход / регистрация
            </button>
          </div>
        </div>
      </header>
      <div className="h-[64px]"></div>
    </>
  );
};

