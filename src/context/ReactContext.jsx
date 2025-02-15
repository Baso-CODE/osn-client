/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect, useState } from "react";
import { getAllPromoIsDeleted } from "../request/promo/getAllIsDeletedPromo";
import { getAllContactCsIsDeleted } from "../request/contact/getAllIsDeletedContactCs";
import { getAllProgramBelajarIsDeleted } from "../request/program/getAllIsDeletedProgram";
import { getAllPengajarIsDeleted } from "../request/pengajar/getAllIsDeletedPengajar";
import { getAllFAQIsDeleted } from "../request/faq/getAllIsDeletedFAQ";

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [promos, setPromos] = useState([]);
  const [contactCs, setContactCs] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const promoResult = await getAllPromoIsDeleted();
        const contactCsResult = await getAllContactCsIsDeleted();
        const programResult = await getAllProgramBelajarIsDeleted();
        const pengajarResult = await getAllPengajarIsDeleted();
        const faqsResult = await getAllFAQIsDeleted();

        setPromos(promoResult.data);
        setContactCs(contactCsResult.data);
        setPrograms(programResult.data);
        setTeachers(pengajarResult.data);
        setFaqs(faqsResult.data);
      } catch (error) {
        setError((prev) => ({ ...prev, pengajar: error.message }));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider
      value={{ promos, contactCs, programs, teachers, faqs, loading, error }}>
      {children}
    </DataContext.Provider>
  );
};
