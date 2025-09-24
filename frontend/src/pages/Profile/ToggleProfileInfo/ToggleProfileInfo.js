import React, { useState } from "react";
import { styled } from "@mui/system";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Divider from "@mui/material/Divider";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import { Link } from "react-router-dom";

// Styled Components
const Root = styled("div")({
  width: "100%",
  margin: "10px 0px",
});

const Heading = styled(Typography)(({ theme }) => ({
  fontSize: theme?.typography?.pxToRem(15) || "15px",
  fontWeight: theme?.typography?.fontWeightRegular || "400",
}));

const ToggleProfileInfo = ({
  title = "Default Title",
  value1 = "Option 1",
  value2,
  link = "/profile",
  exp = false,
}) => {
  const [value, setValue] = useState(value1);
  const [ex, setEx] = useState(false);

  const expandHandler = () => {
    setEx(!ex);
  };

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <Root className="my-3">
      <Accordion
        onClick={expandHandler}
        expanded={ex}
        style={{ backgroundColor: "#EDEFF7" }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Heading>{title}</Heading>
        </AccordionSummary>
        <AccordionDetails>
          <FormControl component="fieldset">
            <RadioGroup
              aria-label="options"
              name="options"
              value={value}
              onChange={handleChange}
            >
              <Link
                style={{ textDecoration: "none", color: "black" }}
                to={link}
              >
                <FormControlLabel
                  value={value1}
                  control={<Radio />}
                  label={value1}
                />
              </Link>
              {value2 && (
                <FormControlLabel
                  value={value2}
                  control={<Radio />}
                  label={value2}
                />
              )}
            </RadioGroup>
          </FormControl>
          <Divider />
        </AccordionDetails>
      </Accordion>
    </Root>
  );
};

export default ToggleProfileInfo;
