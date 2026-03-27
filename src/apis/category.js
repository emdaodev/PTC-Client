import { HttpService } from "@/utils/request/http";

export function getCategories() {
    return HttpService({
        url: `/all/category`,
        method: "GET",
    });
}
