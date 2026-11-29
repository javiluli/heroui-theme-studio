import { useState } from "react";
import { Pagination } from "@heroui/react";
import { ControlSegment } from "../../components/ControlSegment";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { SIZES, type Size } from "../../options";

export function PaginationExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState<Size>("md");
  return (
    <>
      <PlaygroundControls><ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} /></PlaygroundControls>
      <PlaygroundPreview>
        <Pagination size={size}>
          <Pagination.Content>
            <Pagination.Item><Pagination.Previous isDisabled={page === 1} onPress={() => setPage(page - 1)}><Pagination.PreviousIcon /></Pagination.Previous></Pagination.Item>
            {[1, 2, 3].map((number) => (
              <Pagination.Item key={number}><Pagination.Link isActive={page === number} onPress={() => setPage(number)}>{number}</Pagination.Link></Pagination.Item>
            ))}
            <Pagination.Item><Pagination.Next isDisabled={page === 3} onPress={() => setPage(page + 1)}><Pagination.NextIcon /></Pagination.Next></Pagination.Item>
          </Pagination.Content>
        </Pagination>
      </PlaygroundPreview>
    </>
  );
}
