
import SearchBar from "./components/SearchBar";


export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>
        <SearchBar />
        {children}
      </body>
    </html>
  );
}
