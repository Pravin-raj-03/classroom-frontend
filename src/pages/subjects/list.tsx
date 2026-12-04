import { ListView } from "@/components/refine-ui/views/list-view"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { DEPARTMENT_OPTIONS } from "@/constants"
import { CreateButton } from "@/components/refine-ui/buttons/create"

const SubjectList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState('all');
    return (
        <ListView>
            <Breadcrumb />

            <h1 className="page-title">Subjects</h1>

            <div className="intro-row">
                <p> Quick access to essential metrices and management tools. </p>

                <div className="actions-row">
                    <div className="search-field">
                        <Search className="search-icon" />

                        <Input
                            type="text"
                            placeholder="Search by name..."
                            className="pl-10 w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                        <Select value = {selectedDepartment}
                        onValueChange={setSelectedDepartment}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    All departments
                                </SelectItem>
                                {DEPARTMENT_OPTIONS.map(dept => (
                                    <SelectItem key={dept.value}
                                    value={dept.value}>
                                        {dept.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>

                        </Select>

                        <CreateButton />
                    </div>
                </div>
            </div>
        </ListView>
    )
}
export default SubjectList