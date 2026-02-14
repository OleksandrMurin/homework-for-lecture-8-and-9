import { useEffect, useState } from "react";
import {
  deleteExhibitById,
  getExhibitsOfUser,
  type ExhibitType,
} from "../api/exhibitActions";
import { ExhibitCard } from "../components/ExhibitCard";
import { PaginatedList } from "../components/PaginatedList";

//TODO create a wrapper component over posts to elevate the delete function and avoid duplication

const HomePage = () => {
  const [exhibits, setExhibits] = useState<ExhibitType[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const onDelete = (id: number) => {
    deleteExhibitById(id);
    setExhibits((prev) => prev.filter((e) => e.id != id));
  };
  useEffect(() => {
    getExhibitsOfUser({ page: page }).then((res) => {
      setExhibits(res.data);
      setLastPage(res.lastPage);
    });
  }, [page]);
  console.log(exhibits);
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

export default HomePage;
