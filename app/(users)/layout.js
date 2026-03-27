
import "../globals.css";
import Navigation from "../Navigation";
import Footer from "../Footer";



export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Navigation />
        {/* <h1>Hello this is my Next js app</h1> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
