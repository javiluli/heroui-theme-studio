import { useState } from "react";
import { Chip, Input, Label, Table, TextField } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";

const MEMBERS = [
  { id: "1", name: "Lucía Martínez", role: "Design", status: "Active" },
  { id: "2", name: "Carlos Ruiz", role: "Frontend", status: "Active" },
  { id: "3", name: "Ana Pérez", role: "Marketing", status: "Pending" },
  { id: "4", name: "David Jiménez", role: "Backend", status: "Active" },
];

export function TablePlayground() {
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState<"primary" | "secondary">("secondary");
  const rows = MEMBERS.filter((row) =>
    row.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PlaygroundControls>
        <ControlSelect
          label="Variant"
          value={variant}
          options={
            [
              { key: "primary", label: "Primary" },
              { key: "secondary", label: "Secondary" },
            ] as const
          }
          onChange={setVariant}
        />
        <TextField>
          <Label>Search people</Label>
          <Input
            variant="secondary"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter people…"
          />
        </TextField>
      </PlaygroundControls>
      <PlaygroundPreview>
      <div className="w-full min-w-0">
        <Table variant={variant}>
          <Table.ScrollContainer>
            <Table.Content aria-label="Sample team members">
              <Table.Header>
                <Table.Column isRowHeader>Name</Table.Column>
                <Table.Column>Role</Table.Column>
                <Table.Column>State</Table.Column>
              </Table.Header>
              <Table.Body
                items={rows}
                renderEmptyState={() => <p>No results found.</p>}
              >
                {(member) => (
                  <Table.Row id={member.id}>
                    <Table.Cell>{member.name}</Table.Cell>
                    <Table.Cell>{member.role}</Table.Cell>
                    <Table.Cell>
                      <Chip
                        size="sm"
                        color={
                          member.status === "Active" ? "success" : "warning"
                        }
                        variant="soft"
                      >
                        {member.status}
                      </Chip>
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
      </PlaygroundPreview>
    </>
  );
}
