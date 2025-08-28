import ButtonCounter from "./ButtonCounter";

export default {
  title: "Counter/ButtonCounter",
  component: ButtonCounter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  //   Customize the docs table here
  argTypes: {
    buttonStyleVersion: {
      control: "select",
      options: ["counter-button1", "counter-button2", "counter-button3"],
      description: "choose any of the 3 options of different button styles",
    },
    onClick: { action: "clicked" },
    backgroundColor: {
      control: "color",
      description:
        "Please change the background color within the blue spectrum",
      table: {
        defaultValue: { summary: "#00dcff" },
      },
    },

    label: {
      control: "text",
      description: "Button label",
      table: { defaultValue: { summary: "click me" } },
    },

    size: {
      control: "text",
      description: "You can either use small or large",
      table: { defaultValue: { summary: "large" } },
    },
  },
};

export const Large = {
  args: {
    size: "large",
    label: "click me",
    backgroundColor: "#00dcff",
  },

  argTypes: {
    buttonStyleVersion: {
      control: "select",
      options: ["counter-button1", "counter-button2", "counter-button3"],
      description: "choose any of the 3 options of different button styles",
    },
  },

  parameters: {
    docs: {
      description: {
        story: "This is a large button",
      },
    },
  },
};

export const Small = {
  args: {
    size: "small",
    label: "click me",
    backgroundColor: "#00dcff",
  },

  parameters: {
    docs: {
      description: {
        story: "This is a small button",
      },
    },
  },
};
