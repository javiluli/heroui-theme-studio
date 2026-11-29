import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { ControlSegment } from "../../components/ControlSegment";
import { ControlSwitch } from "../../components/ControlSwitch";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { SIZES, type Size } from "../../options";

export function ModalExample() {
  const [size, setSize] = useState<Size>("md");
  const [blur, setBlur] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} />
        <ControlSwitch label="Blur backdrop" value={blur} onChange={setBlur} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Modal>
          <Button variant="secondary">Open modal</Button>
          <Modal.Backdrop variant={blur ? "blur" : "opaque"}>
            <Modal.Container size={size}>
              <Modal.Dialog>
                <Modal.CloseTrigger />
                <Modal.Header><Modal.Heading>Project overview</Modal.Heading></Modal.Header>
                <Modal.Body>Dialogs use the active theme.</Modal.Body>
                <Modal.Footer><Button slot="close">Got it</Button></Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </PlaygroundPreview>
    </>
  );
}
