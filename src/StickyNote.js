import { Box, Button } from "@chakra-ui/react";

function StickyNote({ note, onDelete }) {
  return (
    <Box
      bg={note.color}
      w="200px"
      h="200px"
      p={3}
      m={2}
      borderRadius="md"
      boxShadow="md"
      position="relative"
    >
      {note.content}

      <Button
        size="xs"
        position="absolute"
        top="5px"
        right="5px"
        onClick={() => onDelete(note.id)}
      >
        X
      </Button>
    </Box>
  );
}

export default StickyNote;
