import Card from "./components/Card";
import Counter_toggle from "./components/Counter_toggle";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <div>
      <div className="border-b-2 border-black mb-4 pb-4">
        <Card name="John Doe" role="Admin" />
        <Card name="John Doe" role="Admin" />
      </div>

      <div className="border-b-2 border-black mb-4 pb-4">
        <Counter_toggle />
      </div>
      <div>
        <LoginForm />
      </div>
    </div>
  );
}

export default App;
