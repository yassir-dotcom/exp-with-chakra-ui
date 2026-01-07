import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { Button } from "./components/ui";

function App() {
  return (
    <Box p="10" maxW="1200px" mx="auto">
      <Heading mb="2" fontSize="3xl" fontWeight="bold">
        Button Design System
      </Heading>
      <Text mb="8" color="gray.600">
        A comprehensive button component built with Chakra UI
      </Text>

      <Flex direction="column" gap="8">
        {/* Variants */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg">
            Variants
          </Text>
          <Flex gap="4" wrap="wrap" align="center">
            <Button variant="solid">Solid</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="subtle">Subtle</Button>
            <Button variant="link">Link</Button>
          </Flex>
        </Box>

        {/* Sizes */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg">
            Sizes
          </Text>
          <Flex gap="4" wrap="wrap" align="center">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Flex>
        </Box>

        {/* Color Schemes */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg">
            Color Schemes
          </Text>
          <Flex gap="4" wrap="wrap" align="center">
            <Button colorScheme="brand">Brand</Button>
            <Button colorScheme="success">Success</Button>
            <Button colorScheme="danger">Danger</Button>
            <Button colorScheme="warning">Warning</Button>
            <Button colorScheme="neutral">Neutral</Button>
          </Flex>
        </Box>

        {/* States */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg">
            States
          </Text>
          <Flex gap="4" wrap="wrap" align="center">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
            <Button isLoading>Loading</Button>
            <Button isLoading loadingText="Saving...">
              Loading with text
            </Button>
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
}

export default App;
