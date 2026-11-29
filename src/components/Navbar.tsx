import { Search } from "lucide-react";
import { Button } from "./ui/button";

import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import ProfileAvatar from "./ProfileAvatar";
import { DarkModeToggle } from "./DarkModeToggle";

export default function Navbar() {
  return (
    <nav className="bg-background flex w-full items-center justify-between pr-4 pl-10">
      <div>
        <Field>
          <FieldLabel htmlFor="input-button-group" className="sr-only">
            Search
          </FieldLabel>
          <div className="flex">
            <Input
              id="input-button-group"
              placeholder="Type to search..."
              className="rounded-l-full rounded-r-none pl-4"
            />
            <Button variant="outline" className="rounded-l-none rounded-r-xl">
              <Search />
            </Button>
          </div>
        </Field>
      </div>
      <div className="flex gap-4">
        <DarkModeToggle />
        <ProfileAvatar />
      </div>
    </nav>
  );
}
