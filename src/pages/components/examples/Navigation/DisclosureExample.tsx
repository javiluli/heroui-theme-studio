import { Disclosure } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function DisclosureExample() {
  return (
    <PlaygroundPreview>
      <Disclosure>
        <Disclosure.Heading><Disclosure.Trigger>Project details<Disclosure.Indicator /></Disclosure.Trigger></Disclosure.Heading>
        <Disclosure.Content>Content that can be expanded and collapsed.</Disclosure.Content>
      </Disclosure>
    </PlaygroundPreview>
  );
}
