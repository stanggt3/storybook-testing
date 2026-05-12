import type { Meta, StoryObj } from "@storybook/react-vite";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const meta = {
  title: "MUI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="default-panel-content"
        id="default-panel-header"
      >
        <Typography component="span">Accordion Panel</Typography>
      </AccordionSummary>
      <AccordionDetails id="default-panel-content">
        <Typography>
          Content inside the accordion panel. Click the header to collapse.
        </Typography>
      </AccordionDetails>
    </Accordion>
  ),
};

export const MultipleExpanded: Story = {
  render: (args) => (
    <>
      {(["Panel 1", "Panel 2", "Panel 3"] as const).map((label, index) => (
        <Accordion key={label} {...args}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`multi-panel${index + 1}-content`}
            id={`multi-panel${index + 1}-header`}
          >
            <Typography component="span">{label}</Typography>
          </AccordionSummary>
          <AccordionDetails id={`multi-panel${index + 1}-content`}>
            <Typography>Content for {label}.</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  ),
};

export const WithDisabledPanel: Story = {
  render: (args) => (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="disabled-panel1-content"
          id="disabled-panel1-header"
        >
          <Typography component="span">Panel 1</Typography>
        </AccordionSummary>
        <AccordionDetails id="disabled-panel1-content">
          <Typography>Content for panel 1.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="disabled-panel2-content"
          id="disabled-panel2-header"
        >
          <Typography component="span">Panel 2</Typography>
        </AccordionSummary>
        <AccordionDetails id="disabled-panel2-content">
          <Typography>Content for panel 2.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="disabled-panel3-content"
          id="disabled-panel3-header"
        >
          <Typography component="span">Panel 3 (Disabled)</Typography>
        </AccordionSummary>
        <AccordionDetails id="disabled-panel3-content">
          <Typography>This panel cannot be expanded.</Typography>
        </AccordionDetails>
      </Accordion>
    </>
  ),
};
