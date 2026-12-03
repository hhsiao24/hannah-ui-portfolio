import { useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Box, Button, Image, Popover, Stack, Text } from '@mantine/core';
import { useTimeout } from '@mantine/hooks';
import preview from '@/assets/learning-pathways/project-preview.png';
import classes from './LearningPathwaysProject.module.css';

export function LearningPathwaysProject() {
  const [opened, setOpened] = useState(false);
  const closeDelay = useTimeout(() => setOpened(false), 200);

  function openPreview() {
    closeDelay.clear();
    setOpened(true);
  }

  function handlePointerEnter(event: PointerEvent) {
    if (event.pointerType === 'mouse') {
      openPreview();
    }
  }

  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) {
      closeDelay.start();
    }
  }

  return (
    <Box className={classes.project}>
      <Popover
        width={400}
        position="bottom"
        shadow="md"
        withinPortal={false}
        opened={opened}
        onChange={setOpened}
      >
        <Popover.Target>
          <Box
            component="button"
            type="button"
            className={classes.trigger}
            aria-label="W3Schools Redesign"
            onClick={openPreview}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
          >
            <Text component="span" size="lg" fw={700}>
              W3Schools Redesign <span aria-hidden="true">💻</span>
            </Text>
            <span className={classes.divider} />
            <Text component="span" size="sm" fw={700}>
              Technologies
            </Text>
            <Badge variant="filled" style={{ backgroundColor: '#66a8d8' }}>
              Figma
            </Badge>
          </Box>
        </Popover.Target>
        <Popover.Dropdown
          className={classes.preview}
          p={0}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={closeDelay.clear}
        >
          <Image
            src={preview}
            alt="HTML tutorial prototype with four project options for learners"
          />
          <Stack p="lg" gap="md">
            <Text size="lg" fw={700}>
              W3Schools Redesign
            </Text>
            <Text size="sm">
              A motivation feature that helps first-year CS students build a website they care
              about, with a guided learning path, visible milestones, and ways to share progress.
            </Text>
            <Button
              component={Link}
              to="/?project=learning-pathways"
              state={{ fromProjectPreview: true }}
              variant="outline"
              fullWidth
            >
              Learn more
            </Button>
          </Stack>
        </Popover.Dropdown>
      </Popover>
    </Box>
  );
}
