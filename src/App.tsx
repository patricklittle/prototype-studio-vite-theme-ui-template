import { Badge, Box, Button, Card, Container, Flex, Grid, Heading, Text } from 'theme-ui';

const features = [
  'Vite + React + TypeScript',
  'Theme UI provider and design tokens',
  'Agent-friendly component structure',
];

export function App() {
  return (
    <Box
      as="main"
      sx={{
        minHeight: '100vh',
        bg: 'background',
        backgroundImage:
          'radial-gradient(circle at top left, rgba(99, 91, 255, 0.18), transparent 32rem)',
        py: [4, 5, 6],
      }}
    >
      <Container sx={{ maxWidth: 1120, px: [3, 4] }}>
        <Grid columns={[1, null, '1.1fr 0.9fr']} gap={[4, 5]} sx={{ alignItems: 'center' }}>
          <Box>
            <Badge
              sx={{
                bg: 'highlight',
                borderRadius: 999,
                color: 'primary',
                fontWeight: 700,
                mb: 3,
                px: 3,
                py: 2,
              }}
            >
              Prototype Studio Template
            </Badge>
            <Heading
              as="h1"
              sx={{
                fontSize: ['3rem', '4.5rem', '6rem'],
                letterSpacing: '-0.07em',
                lineHeight: 0.9,
                mb: 4,
              }}
            >
              Build a sharp prototype from a clean start.
            </Heading>
            <Text sx={{ color: 'text', fontSize: [2, 3], lineHeight: 1.65, maxWidth: 680, mb: 4 }}>
              This starter is intentionally small: a polished landing surface, Theme UI tokens,
              and obvious files for an agent to edit safely.
            </Text>
            <Flex sx={{ flexWrap: 'wrap', gap: 3 }}>
              <Button>Start editing</Button>
              <Button variant="secondary">View components</Button>
            </Flex>
          </Box>

          <Card>
            <Heading as="h2" sx={{ fontSize: 4, mb: 3 }}>
              What is included
            </Heading>
            <Grid gap={3}>
              {features.map((feature) => (
                <Flex
                  key={feature}
                  sx={{
                    alignItems: 'center',
                    bg: 'muted',
                    borderRadius: 16,
                    gap: 3,
                    p: 3,
                  }}
                >
                  <Box
                    sx={{
                      bg: 'secondary',
                      borderRadius: 999,
                      height: 12,
                      width: 12,
                    }}
                  />
                  <Text sx={{ fontWeight: 700 }}>{feature}</Text>
                </Flex>
              ))}
            </Grid>
          </Card>
        </Grid>
      </Container>
    </Box>
  );
}
