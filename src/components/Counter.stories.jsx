import Counter from "./Counter";
import { useState } from "react";
import ButtonCounter from "./ButtonCounter";
import { within, userEvent } from "storybook/internal/test";

export default {
  title: "Counter/Page",
  component: Counter,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export const Default = () => {
  const [count, setCount] = useState(0);
  const handleCount = () => {
    setCount(count + 1);
  };
  return (
    <Counter>
      <ButtonCounter
        onClick={handleCount}
        label={`increment`}
        backgroundColor={"green"}
        buttonStyleVersion={"counter-button1"}
        size={"large"}
      />
    </Counter>
  );
};

export const IncrementByTwo = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: ButtonCounter });
    await userEvent.click(button, { delay: 200 });
    await userEvent.click(button);
  },
};
