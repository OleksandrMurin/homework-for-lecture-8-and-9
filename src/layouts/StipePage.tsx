import { useEffect, useState } from "react";
import {
  deleteExhibitById,
  getAllExhibits,
  type ExhibitType,
} from "../api/exhibitActions";
import { ExhibitCard } from "../components/ExhibitCard";
import { PaginatedList } from "../components/PaginatedList";

const StipePage = () => {
  const [exhibits, setExhibits] = useState<ExhibitType[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const onDelete = (id: number) => {
    deleteExhibitById(id);
    setExhibits((prev) => prev.filter((e) => e.id != id));
  };
  useEffect(() => {
    getAllExhibits({ page: page }).then((res) => {
      setExhibits(res.data);
      setLastPage(res.lastPage);
    });
  }, [page]);

  return (
    <PaginatedList
      page={page}
      lastPage={lastPage}
      onPageChange={(p) => setPage(p)}
    >
      {exhibits!.map((item) => {
        return (
          <ExhibitCard
            key={item.id}
            exhibit={item}
            onDelete={() => onDelete(item.id)}
          />
        );
      })}
    </PaginatedList>
  );
};

export default StipePage;
