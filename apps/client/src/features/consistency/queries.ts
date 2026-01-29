import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { consistencyApi } from "@/lib/api/consistency.api";

export function useConsistency(year: number) {
    return useQuery({
        queryKey: queryKeys.consistency.year(year),
        queryFn: () => consistencyApi.getConsistencyData(year),
    });
}
