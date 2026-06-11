import React, { useEffect, useState, useCallback } from "react";
import {
  createColumnHelper,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import { toast } from "sonner";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  ExclamationTriangleIcon, // Added for ModalBox config reference
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@headlessui/react";
import * as XLSX from "xlsx";

// API Import
import { deleteCourse, getCoursesList, updateCourseStatus } from "api/applicationmanagement/courses"; // Ensure deleteCourse is exported from here

// UI & Components
import { Page } from "components/shared/Page";
import PremiumEmptyState from "components/EmptyState/EmptyState";
import { Box, Card } from "components/ui";
import { useLockScrollbar, useLocalStorage } from "hooks";
import { fuzzyFilter } from "utils/react-table/fuzzyFilter";
import { useSkipper } from "utils/react-table/useSkipper";
import { PaginationSection } from "components/shared/table/PaginationSection";
import { verifyRole } from "utils/utilities";
import { TableSkeleton } from "components/shared/TableSkeleton";
import { GridSkeleton } from "components/shared/GridSkeleton";
import { ListView } from "components/tables/users-datatable/ListView";
import { CustomToolbar } from "components/customs/CustomToolbar";

// Course Components
import { CourseDrawer } from "./CourseDrawer";
import { CourseGridView } from "./CourseGridview";
import { ConfirmModal } from "components/shared/ConfirmModal"; // Local Custom Delete Modal Import
import { StyledSwitch } from "components/shared/form/StyledSwitch";

/* ========================================================================= 
   REUSABLE MODALBOX FOR COURSE DELETION
   ========================================================================= */
function CourseDeleteModal({ show, onClose, data, list }) {
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const state = error ? "error" : success ? "success" : "pending";

  const messages = {
    pending: {
      Icon: ExclamationTriangleIcon,
      title: "Are you sure?",
      description: "Are you sure you want to delete this course tracker block? This will unmap all assigned schedules, batch timelines, and curriculum maps permanently.",
      actionText: "Delete Course",
    },
    success: {
      title: "Course Deleted",
    },
    error: {
      description: "Something went wrong while executing the course drop schema routine from the cloud records.",
    },
  };

  const onOk = async () => {
    if (!data) {
      toast.error("Invalid Course Identifier Provided");
      return;
    }
    try {
      setConfirmLoading(true);
      const res = await deleteCourse({ CourseId: data });
      if (res.code === 200) {
        toast.success(res.message || "Course tracking segment dropped successfully");
        list();
        setSuccess(true);
        setError(false);
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        toast.error(res.message || "Failed removing course asset data blocks");
        setError(true);
      }
    } catch (err) {
      console.error("Course drop routine sequence crash:", err);
      toast.error("An error occurred during course asset deletion");
      setError(true);
    } finally {
      setConfirmLoading(false);
    }
  };

  useEffect(() => {
    if (!show) {
      setSuccess(false);
      setError(false);
      setConfirmLoading(false);
    }
  }, [show]);

  return (
    <ConfirmModal
      show={show}
      onClose={() => {
        setSuccess(false);
        setError(false);
        onClose();
      }}
      messages={messages}
      onOk={onOk}
      confirmLoading={confirmLoading}
      state={state}
    />
  );
}

/* ========================================================================= 
   MAIN MANAGE COURSES PAGE MODULE
   ========================================================================= */
const ManageCourses = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const columnHelper = createColumnHelper();

  // State Management
  const [coursesList, setCoursesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchText, setSearchText] = useState("");
  const [apiFailed, setApiFailed] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Table Configuration State
  const [tableSettings, setTableSettings] = useState({
    enableFullScreen: false,
    enableSorting: true,
    enableColumnFilters: true,
  });

  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [viewType, setViewType] = useLocalStorage("courses-table-view-type", "list");
  const [columnVisibility, setColumnVisibility] = useLocalStorage("column-visibility-courses", {});
  const [columnPinning, setColumnPinning] = useLocalStorage("column-pinning-courses", {});
  const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper();

  // Action State
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [statusLoading, setStatusLoading] = useState({});

  // Core Data Fetching
  const fetchCourses = useCallback(
    async (search = searchText, page = activePage, pageSize = limit) => {
      try {
        setLoading(true);
        setApiFailed(false);

        const res = await getCoursesList({ search, limit: pageSize, page });

        if (res?.code === 200) {
          const rawCourses = res.data?.rows || [];
          const totalCount = res.data?.count || 0;

          const transformed = rawCourses.map((course) => ({
            course_id: course.CourseId,
            CourseTitle: course.CourseTitle,
            CourseCode: course.CourseCode,
            ExamName: course.Exam?.ExamName || "-",
            StartDate: course.StartDate,
            isdeleted: course.isdeleted,
            status: course.Status == 1,
            addedOn: course.addedon || "",
            CoverImage: course.CoverImage,
            CourseListPrice: course.CourseListPrice,
            CourseLaunchPrice: course.CourseLaunchPrice,
            NoOfSeats: course.NoOfSeats,
            TagLine: course.TagLine,
            Description: course.Description,
            data: course, // Keep original data for drawer details
          }));

          setTotal(totalCount);
          setCoursesList(transformed);
        } else {
          setCoursesList([]);
          toast.error(res?.message || "Failed to fetch courses");
          setApiFailed(true);
        }
      } catch (err) {
        console.error("Fetch courses error:", err);
        setCoursesList([]);
        toast.error("Something went wrong while fetching courses");
        setApiFailed(true);
      } finally {
        setLoading(false);
        setIsSearching(false);
      }
    },
    [activePage, limit, searchText]
  );

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Event Handlers
  const handleSearch = (searchValue) => {
    setSearchText(searchValue);
    setActivePage(1);
    setIsSearching(true);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setActivePage(1);
  };

  const handlePageChange = (newPage) => {
    setActivePage(newPage);
  };

  const handleViewCourse = useCallback((courseId) => {
    const course = coursesList.find((c) => c.course_id === courseId);
    if (course) {
      setSelectedCourse(course?.data || course); // Pass original data to drawer
      setIsDrawerOpen(true);
    }
  }, [coursesList]);

  const handleEditCourse = useCallback((courseId, rowData) => {
    navigate(`edit-course`, { state: { courseData: rowData } });
  }, [navigate]);

  const exportToExcel = async () => {
    try {
      setLoading(true);
      // Fetch all dynamic matching records using a large ceiling threshold or total state metric
      const res = await getCoursesList({
        page: 1,
        limit: total || 1000,
        search: searchText,
      });

      const rawRows = res?.data?.rows || [];

      if (rawRows.length === 0) {
        toast.error("No data available to export");
        return;
      }

      const formatDate = (dateString) => {
        if (!dateString) return "—";
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "—";
        return `${String(date.getDate()).padStart(2, "0")}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}-${date.getFullYear()}`;
      };

      // Formulate customized mapping for the Courses structural properties
      const excelData = rawRows.map((course, idx) => ({
        "SR No": idx + 1,
        "Course Title": course.CourseTitle || "-",
        "Course Code": course.CourseCode || "-",
        "Exam Name": course.Exam?.ExamName || "-",
        "Price (INR)": course.CourseLaunchPrice || course.CourseListPrice || 0,
        "Total Seats": course.NoOfSeats || "-",
        "Status": course.Status == 1 ? "Active" : "Inactive",
        "Start Date": formatDate(course.StartDate),
        "Added On": formatDate(course.addedon),
      }));

      const worksheet = XLSX.utils.json_to_sheet(excelData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Courses");
      XLSX.writeFile(workbook, "Courses_List.xlsx");
      toast.success("Courses exported successfully");
    } catch (error) {
      console.error("Excel Export Failure:", error);
      toast.error("Failed to export courses");
    } finally {
      setLoading(false);
    }
  };

  const shouldShowToolbar = () => {
    if (apiFailed) return false;
    if (loading && !isSearching) return false;
    if (coursesList.length === 0 && !searchText) return false;
    return true;
  };

  // Columns Mapping
  const courseColumns = [
    columnHelper.display({
      id: "serial_no",
      header: "Sr.No",
      cell: (info) => <div className="text-center">{info.row.index + 1 + (activePage - 1) * limit}</div>,
    }),
    columnHelper.display({
      id: "CourseTitle",
      header: "Course Title",
      accessorKey: "CourseTitle",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700">{row.original.CourseTitle}</span>
        </div>
      ),
    }),
    { header: "Course Code", accessorKey: "CourseCode" },
    { header: "Exam Name", accessorKey: "ExamName" },
    columnHelper.display({
      id: "StartDate",
      header: "Start Date",
      accessorKey: "StartDate",
      cell: ({ row }) => {
        const date = row.original.StartDate;
        if (!date) return <span className="text-gray-400 font-medium italic">TBD</span>;
        return (
          <span className="font-medium text-slate-600">
            {new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
          </span>
        );
      }
    }),
    columnHelper.accessor((row) => row.status, {
      id: "status",
      header: "Status",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <StyledSwitch
            checked={row.original.status}
            onChange={(checked) =>
              handleUpdateStatus(row.original.course_id, checked)
            }
            loading={statusLoading[row.original.course_id] || false}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "Action",
      cell: ({ row }) => {
        const editDisabled = verifyRole(300004);
        const deleteDisabled = verifyRole(300005);
        const courseId = row.original.course_id;

        return (
          <div className="flex gap-3">
            <button
              onClick={() => handleViewCourse(courseId)}
              className="btn-base btn bg-gray-150 dark:bg-surface-2 dark:text-dark-50 dark:hover:bg-surface-1 size-8 shrink-0 rounded-full p-0 text-gray-900 hover:bg-gray-200"
            >
              <ArrowUpRightIcon className="h-4 w-4" />
            </button>
            <Button
              disabled={editDisabled}
              onClick={() => !editDisabled && handleEditCourse(courseId, row.original.data)}
              className={`rounded-lg transition-colors ${editDisabled ? "cursor-not-allowed text-gray-300" : "cursor-pointer text-blue-500 hover:bg-blue-50"
                }`}
            >
              <PencilIcon className="h-5 w-5" />
            </Button>
            <button
              disabled={deleteDisabled}
              onClick={() => {
                if (!deleteDisabled) {
                  setSelectedId(courseId);
                  setDeleteModal(true);
                }
              }}
              className={`rounded-lg transition-colors ${deleteDisabled ? "cursor-not-allowed text-gray-200" : "cursor-pointer text-red-500 hover:bg-red-50"
                }`}
            >
              <TrashIcon className="h-5 w-5" />
            </button>
          </div>
        );
      },
    }),
  ];

  // ---------------- STATUS UPDATE ----------------
  const handleUpdateStatus = async (courseId, newStatus) => {
    if (verifyRole(300010)) {
      toast.error("Not allowed to change status");
      return;
    }
    try {
      setStatusLoading((prev) => ({ ...prev, [courseId]: true }));
      const res = await updateCourseStatus({
        CourseId: courseId,
        status: newStatus ? 1 : 0,
      });

      if (res.code === 200) {
        toast.success("Course status updated");
        setCoursesList((prev) =>
          prev.map((item) =>
            item.course_id === courseId
              ? { ...item, status: newStatus ? 1 : 0 }
              : item
          )
        );
      } else {
        toast.error(res.message || "Failed to update status");
      }
    } catch (err) {
      toast.error("Something went wrong while updating status");
    } finally {
      setStatusLoading((prev) => ({ ...prev, [courseId]: false }));
    }
  };
  // Table Configuration
  const table = useReactTable({
    data: coursesList,
    columns: courseColumns,
    initialState: { pagination: { pageSize: limit } },
    state: {
      globalFilter,
      sorting,
      columnVisibility,
      columnPinning,
      tableSettings,
      viewType,
    },
    meta: {
      updateData: (rowIndex, columnId, value) => {
        skipAutoResetPageIndex();
        setCoursesList((old) =>
          old.map((row, index) => (index === rowIndex ? { ...old[rowIndex], [columnId]: value } : row))
        );
      },
      deleteRow: (row) => {
        setSelectedId(row.original.course_id);
        setDeleteModal(true);
      },
      setTableSettings,
      setViewType,
      onViewUser: handleViewCourse,
      onEditUser: handleEditCourse,
    },
    filterFns: { fuzzy: fuzzyFilter },
    enableSorting: tableSettings.enableSorting,
    enableColumnFilters: tableSettings.enableColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    globalFilterFn: fuzzyFilter,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onColumnPinningChange: setColumnPinning,
    autoResetPageIndex,
    manualPagination: true,
    pageCount: Math.ceil(total / limit) || 1,
  });

  useLockScrollbar(tableSettings.enableFullScreen);
  const rows = table.getRowModel().rows;
  const WrapComponent = viewType === "list" ? Card : Box;

  return (
    <Page title="Manage Courses">
      <div className="transition-content w-full pb-5">
        <div
          className={clsx(
            "flex h-full w-full flex-col",
            tableSettings.enableFullScreen && "dark:bg-dark-900 fixed inset-0 z-61 bg-white pt-3"
          )}
        >
          {/* Header Section */}
          <div className="relative mb-4 flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-6 pb-6">
            <div className="space-y-1">
              <h1 className="text-foreground text-xl font-semibold tracking-tight md:text-2xl">
                Manage Courses
              </h1>
              <p className="text-muted-foreground text-sm font-medium">
                Update course details, schedules, and configurations.
              </p>
            </div>

            <Button
              disabled={verifyRole(300003)}
              onClick={() => navigate("add-course")}
              className={clsx(
                "flex items-center gap-2 rounded px-4 py-2 font-semibold text-black shadow-lg transition-all hover:shadow-xl",
                verifyRole(300003) ? "cursor-not-allowed opacity-50 bg-gray-400" : "cursor-pointer"
              )}
              style={!verifyRole(300003) ? { background: "var(--app-btn-primary)" } : {}}
            >
              <PlusIcon className="h-4 w-4" />
              Add Course
            </Button>

            <div className="absolute bottom-0 left-0 w-full">
              <div className="via-border h-[1.5px] w-full bg-gradient-to-r from-transparent to-transparent" />
              <div className="absolute top-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#366db0] to-transparent" />
            </div>
          </div>

          {shouldShowToolbar() && (
            <CustomToolbar table={table} onExportExcel={exportToExcel} onSearch={handleSearch} searchValue={searchText} />
          )}

          {/* Table Container */}
          <div
            className={clsx(
              "transition-content flex grow flex-col pt-3",
              tableSettings.enableFullScreen ? "overflow-hidden" : "px-(--margin-x)"
            )}
          >
            <WrapComponent
              className={clsx(
                "relative flex grow flex-col",
                tableSettings.enableFullScreen && "overflow-hidden"
              )}
            >
              {loading ? (
                viewType === "list" ? <TableSkeleton limit={limit} /> : <GridSkeleton limit={limit} />
              ) : coursesList.length === 0 ? (
                <PremiumEmptyState
                  title={apiFailed ? "Failed to Load Courses" : "No Courses Found"}
                  desc={
                    apiFailed
                      ? "Unable to fetch courses. Please check your network connection or API URL."
                      : searchText
                        ? `No results found for "${searchText}". Try a different search term.`
                        : "It looks like there are no courses registered yet. Start by adding a new course."
                  }
                  onAction={!apiFailed && !searchText ? () => navigate("add-course") : undefined}
                  actionText={!apiFailed && !searchText ? "Add Course" : undefined}
                />
              ) : viewType === "list" ? (
                <ListView table={table} rows={rows} flexRender={flexRender} />
              ) : (
                <CourseGridView table={table} rows={rows} />
              )}

              {coursesList.length > 0 && (
                <div
                  className={clsx(
                    "pb-4 sm:pt-4",
                    (viewType === "list" || tableSettings.enableFullScreen) && "px-4 sm:px-5",
                    tableSettings.enableFullScreen && "dark:bg-dark-800 bg-gray-50",
                    !(table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) && "pt-4",
                    viewType === "grid" && !tableSettings.enableFullScreen && "mt-3"
                  )}
                >
                  <PaginationSection
                    table={table}
                    totalCount={total}
                    limit={limit}
                    activePage={activePage}
                    setLimit={handleLimitChange}
                    setActivePage={handlePageChange}
                  />
                </div>
              )}
            </WrapComponent>
          </div>
        </div>
      </div>

      {/* Course Custom Delete Modal Instance wired to State Controls */}
      <CourseDeleteModal
        show={deleteModal}
        onClose={() => { setDeleteModal(false); setSelectedId(""); }}
        data={selectedId}
        list={fetchCourses}
      />

      <CourseDrawer
        isOpen={isDrawerOpen}
        close={() => setIsDrawerOpen(false)}
        course={selectedCourse}
      />
    </Page>
  );
};

export default ManageCourses;