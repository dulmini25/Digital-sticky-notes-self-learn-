import { Box, Heading } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

function App() {
  return (
    <Box p={5}>
      <Heading mb={4}>Sticky Note Demo</Heading>

      <MotionBox
        drag
        bg="yellow.200"
        w="200px"
        h="200px"
        p={3}
        borderRadius="md"
        boxShadow="md"
        cursor="grab"
      >
        Drag Me 🚀
      </MotionBox>
    </Box>
  );
}

export default App;

